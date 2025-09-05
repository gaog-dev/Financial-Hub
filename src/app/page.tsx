'use client'

import { useState, useEffect } from 'react'
import { Search, Package, MapPin, Calendar, Clock, TrendingUp, TrendingDown, DollarSign, Bitcoin, RefreshCw, History, Bell, BarChart3, ArrowRightLeft, RotateCcw, Plus, X, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface TrackingEvent {
  id: string
  status: string
  location: string
  description: string
  timestamp: string
}

interface PackageData {
  id: string
  trackingCode: string
  carrier: string
  status: string
  origin: string
  destination: string
  weight?: number
  dimensions?: string
  value?: number
  description?: string
  estimatedDelivery?: string
  actualDelivery?: string
  createdAt: string
  updatedAt: string
  trackingEvents: TrackingEvent[]
}

interface CurrencyRate {
  code: string
  name: string
  rate: number
  change: number
  flag: string
}

interface ConversionHistory {
  id: string
  fromCurrency: string
  toCurrency: string
  amount: number
  result: number
  rate: number
  timestamp: string
}

interface StockPrice {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
}

interface CryptoPrice {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  marketCap: number
  volume24h: number
}

interface PriceAlert {
  id: string
  symbol: string
  name: string
  type: 'stock' | 'crypto'
  targetPrice: number
  condition: 'above' | 'below'
  currentPrice: number
  active: boolean
  createdAt: string
  triggeredAt?: string
}

const statusColors: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  PICKED_UP: 'bg-blue-100 text-blue-800 border-blue-200',
  IN_TRANSIT: 'bg-purple-100 text-purple-800 border-purple-200',
  OUT_FOR_DELIVERY: 'bg-orange-100 text-orange-800 border-orange-200',
  DELIVERED: 'bg-green-100 text-green-800 border-green-200',
  DELAYED: 'bg-red-100 text-red-800 border-red-200',
  LOST: 'bg-gray-100 text-gray-800 border-gray-200',
  RETURNED: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  CANCELLED: 'bg-red-100 text-red-800 border-red-200'
}

const statusLabels: Record<string, string> = {
  PENDING: 'Pendente',
  PICKED_UP: 'Coletado',
  IN_TRANSIT: 'Em Trânsito',
  OUT_FOR_DELIVERY: 'Saiu para Entrega',
  DELIVERED: 'Entregue',
  DELAYED: 'Atrasado',
  LOST: 'Extraviado',
  RETURNED: 'Devolvido',
  CANCELLED: 'Cancelado'
}

const currencyRates: CurrencyRate[] = [
  { code: 'USD', name: 'Dólar Americano', rate: 5.25, change: 0.5, flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', rate: 5.65, change: -0.2, flag: '🇪🇺' },
  { code: 'GBP', name: 'Libra Esterlina', rate: 6.45, change: 0.3, flag: '🇬🇧' },
  { code: 'JPY', name: 'Iene Japonês', rate: 0.035, change: -0.1, flag: '🇯🇵' },
  { code: 'ARS', name: 'Peso Argentino', rate: 0.006, change: 1.2, flag: '🇦🇷' },
  { code: 'CNY', name: 'Yuan Chinês', rate: 0.72, change: 0.1, flag: '🇨🇳' }
]

const stockPrices: StockPrice[] = [
  { symbol: 'PETR4', name: 'Petrobras', price: 37.85, change: 1.25, changePercent: 3.41, volume: 28400000 },
  { symbol: 'VALE3', name: 'Vale', price: 68.90, change: -0.55, changePercent: -0.79, volume: 15600000 },
  { symbol: 'ITUB4', name: 'Itaú Unibanco', price: 32.15, change: 0.45, changePercent: 1.42, volume: 18900000 },
  { symbol: 'BBDC4', name: 'Bradesco', price: 22.80, change: 0.30, changePercent: 1.33, volume: 12400000 },
  { symbol: 'ABEV3', name: 'Ambev', price: 14.95, change: -0.15, changePercent: -0.99, volume: 8900000 },
  { symbol: 'WEGE3', name: 'WEG', price: 38.60, change: 0.85, changePercent: 2.25, volume: 6700000 }
]

const cryptoPrices: CryptoPrice[] = [
  { symbol: 'BTC', name: 'Bitcoin', price: 287450.00, change: 5250.00, changePercent: 1.86, marketCap: 5.64e12, volume24h: 1.45e11 },
  { symbol: 'ETH', name: 'Ethereum', price: 15230.00, change: 230.00, changePercent: 1.53, marketCap: 1.83e12, volume24h: 6.8e10 },
  { symbol: 'BNB', name: 'Binance Coin', price: 1850.00, change: -15.00, changePercent: -0.81, marketCap: 2.85e11, volume24h: 1.2e10 },
  { symbol: 'SOL', name: 'Solana', price: 680.00, change: 25.00, changePercent: 3.81, marketCap: 3.02e11, volume24h: 3.5e10 },
  { symbol: 'XRP', name: 'Ripple', price: 2.85, change: 0.12, changePercent: 4.40, marketCap: 1.62e11, volume24h: 2.8e10 },
  { symbol: 'ADA', name: 'Cardano', price: 3.45, change: -0.08, changePercent: -2.27, marketCap: 1.22e11, volume24h: 8.5e9 }
]

export default function Home() {
  const [trackingCode, setTrackingCode] = useState('')
  const [packageData, setPackageData] = useState<PackageData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const [amount, setAmount] = useState('')
  const [fromCurrency, setFromCurrency] = useState('BRL')
  const [toCurrency, setToCurrency] = useState('USD')
  const [conversionResult, setConversionResult] = useState<number | null>(null)
  const [conversionHistory, setConversionHistory] = useState<ConversionHistory[]>([])
  const [converting, setConverting] = useState(false)
  
  // Estados para alertas de preço
  const [priceAlerts, setPriceAlerts] = useState<PriceAlert[]>([])
  const [showAlertModal, setShowAlertModal] = useState(false)
  const [newAlert, setNewAlert] = useState({
    symbol: '',
    name: '',
    type: 'stock' as 'stock' | 'crypto',
    targetPrice: 0,
    condition: 'above' as 'above' | 'below'
  })

  const handleSearch = async () => {
    if (!trackingCode.trim()) {
      setError('Por favor, digite um código de rastreamento')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch(`/api/packages/tracking/${trackingCode}`)
      const result = await response.json()

      if (result.success) {
        setPackageData(result.data)
      } else {
        setError(result.error || 'Encomenda não encontrada')
        setPackageData(null)
      }
    } catch (error) {
      setError('Erro ao buscar encomenda')
      setPackageData(null)
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  const handleConvert = () => {
    if (!amount || !fromCurrency || !toCurrency) {
      return
    }

    setConverting(true)
    
    setTimeout(() => {
      const amountNum = parseFloat(amount)
      let rate = 1
      
      if (fromCurrency === 'BRL' && toCurrency !== 'BRL') {
        const targetCurrency = currencyRates.find(c => c.code === toCurrency)
        rate = targetCurrency ? 1 / targetCurrency.rate : 1
      } else if (fromCurrency !== 'BRL' && toCurrency === 'BRL') {
        const sourceCurrency = currencyRates.find(c => c.code === fromCurrency)
        rate = sourceCurrency ? sourceCurrency.rate : 1
      } else if (fromCurrency !== 'BRL' && toCurrency !== 'BRL') {
        const sourceCurrency = currencyRates.find(c => c.code === fromCurrency)
        const targetCurrency = currencyRates.find(c => c.code === toCurrency)
        if (sourceCurrency && targetCurrency) {
          rate = targetCurrency.rate / sourceCurrency.rate
        }
      }
      
      const result = amountNum * rate
      setConversionResult(result)
      
      const newHistory: ConversionHistory = {
        id: Date.now().toString(),
        fromCurrency,
        toCurrency,
        amount: amountNum,
        result,
        rate,
        timestamp: new Date().toISOString()
      }
      
      setConversionHistory(prev => [newHistory, ...prev.slice(0, 9)])
      setConverting(false)
    }, 500)
  }

  const handleCurrenciesSwap = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
    if (conversionResult !== null) {
      setConversionResult(parseFloat(amount))
    }
  }

  // Funções para gerenciar alertas
  const handleAddAlert = () => {
    if (!newAlert.symbol || !newAlert.name || newAlert.targetPrice <= 0) {
      return
    }

    const currentPrice = [...stockPrices, ...cryptoPrices].find(
      item => item.symbol === newAlert.symbol
    )?.price || 0

    const alert: PriceAlert = {
      id: Date.now().toString(),
      symbol: newAlert.symbol,
      name: newAlert.name,
      type: newAlert.type,
      targetPrice: newAlert.targetPrice,
      condition: newAlert.condition,
      currentPrice,
      active: true,
      createdAt: new Date().toISOString()
    }

    setPriceAlerts(prev => [alert, ...prev])
    setShowAlertModal(false)
    setNewAlert({
      symbol: '',
      name: '',
      type: 'stock',
      targetPrice: 0,
      condition: 'above'
    })
  }

  const handleDeleteAlert = (id: string) => {
    setPriceAlerts(prev => prev.filter(alert => alert.id !== id))
  }

  const handleToggleAlert = (id: string) => {
    setPriceAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, active: !alert.active } : alert
    ))
  }

  const checkAlerts = () => {
    const allAssets = [...stockPrices, ...cryptoPrices]
    
    setPriceAlerts(prev => prev.map(alert => {
      const currentAsset = allAssets.find(asset => asset.symbol === alert.symbol)
      if (!currentAsset || !alert.active) return alert

      const isTriggered = alert.condition === 'above' 
        ? currentAsset.price >= alert.targetPrice
        : currentAsset.price <= alert.targetPrice

      if (isTriggered && !alert.triggeredAt) {
        return { ...alert, currentPrice: currentAsset.price, triggeredAt: new Date().toISOString() }
      }

      return { ...alert, currentPrice: currentAsset.price }
    }))
  }

  // Verificar alertas a cada 5 segundos
  useEffect(() => {
    const interval = setInterval(checkAlerts, 5000)
    return () => clearInterval(interval)
  }, [])

  const formatCurrency = (value: number, currency: string) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: currency === 'BRL' ? 'BRL' : 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value)
  }

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('pt-BR').format(value)
  }

  const formatCrypto = (value: number) => {
    if (value >= 1e9) return `R$ ${(value / 1e9).toFixed(2)}B`
    if (value >= 1e6) return `R$ ${(value / 1e6).toFixed(2)}M`
    if (value >= 1e3) return `R$ ${(value / 1e3).toFixed(2)}K`
    return `R$ ${value.toFixed(2)}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center py-8">
          <div className="relative w-24 h-24 mx-auto mb-6">
            <img
              src="/logo.svg"
              alt="Financial Hub Logo"
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-green-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Financial Hub
          </h1>
          <p className="text-xl md:text-2xl text-gray-300">
            Rastreamento, Câmbio e Mercados Financeiros em um só lugar
          </p>
        </div>

        <Tabs defaultValue="tracking" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-slate-800/50 backdrop-blur-sm border border-slate-700">
            <TabsTrigger value="tracking" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Package className="w-4 h-4 mr-2" />
              Rastreamento
            </TabsTrigger>
            <TabsTrigger value="currency" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <ArrowRightLeft className="w-4 h-4 mr-2" />
              Câmbio
            </TabsTrigger>
            <TabsTrigger value="markets" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <BarChart3 className="w-4 h-4 mr-2" />
              Mercados
            </TabsTrigger>
          </TabsList>

          <TabsContent value="tracking" className="space-y-8">
            <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Search className="w-5 h-5 text-blue-400" />
                  Rastrear Encomenda
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Digite o código de rastreamento para verificar o status da sua encomenda
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Input
                    placeholder="Digite o código de rastreamento"
                    value={trackingCode}
                    onChange={(e) => setTrackingCode(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="flex-1 bg-slate-700/50 border-slate-600 text-white placeholder-gray-400"
                  />
                  <Button onClick={handleSearch} disabled={loading} className="bg-blue-600 hover:bg-blue-700">
                    {loading ? 'Buscando...' : 'Rastrear'}
                  </Button>
                </div>
                {error && (
                  <div className="mt-2 text-red-400 text-sm">
                    {error}
                  </div>
                )}
              </CardContent>
            </Card>

            {loading && (
              <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <Skeleton className="h-4 w-full bg-slate-700" />
                    <Skeleton className="h-4 w-3/4 bg-slate-700" />
                    <Skeleton className="h-4 w-1/2 bg-slate-700" />
                  </div>
                </CardContent>
              </Card>
            )}

            {packageData && (
              <div className="space-y-6">
                <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Package className="w-5 h-5 text-blue-400" />
                      Detalhes da Encomenda
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-400">Código de Rastreamento</p>
                        <p className="font-semibold text-white">{packageData.trackingCode}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Transportadora</p>
                        <p className="font-semibold text-white">{packageData.carrier}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Status</p>
                        <Badge className={statusColors[packageData.status] || ''}>
                          {statusLabels[packageData.status] || packageData.status}
                        </Badge>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Origem</p>
                        <p className="font-semibold text-white flex items-center gap-1">
                          <MapPin className="w-4 h-4 text-blue-400" />
                          {packageData.origin}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Destino</p>
                        <p className="font-semibold text-white flex items-center gap-1">
                          <MapPin className="w-4 h-4 text-blue-400" />
                          {packageData.destination}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Previsão de Entrega</p>
                        <p className="font-semibold text-white flex items-center gap-1">
                          <Calendar className="w-4 h-4 text-blue-400" />
                          {packageData.estimatedDelivery
                            ? new Date(packageData.estimatedDelivery).toLocaleDateString('pt-BR')
                            : 'Não informada'
                          }
                        </p>
                      </div>
                      {packageData.weight && (
                        <div>
                          <p className="text-sm text-gray-400">Peso</p>
                          <p className="font-semibold text-white">{packageData.weight} kg</p>
                        </div>
                      )}
                      {packageData.value && (
                        <div>
                          <p className="text-sm text-gray-400">Valor</p>
                          <p className="font-semibold text-white">R$ {packageData.value.toFixed(2)}</p>
                        </div>
                      )}
                    </div>
                    {packageData.description && (
                      <div className="mt-4">
                        <p className="text-sm text-gray-400">Descrição</p>
                        <p className="text-gray-300">{packageData.description}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Clock className="w-5 h-5 text-blue-400" />
                      Histórico de Rastreamento
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {packageData.trackingEvents.map((event, index) => (
                        <div key={event.id}>
                          <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <Badge className={statusColors[event.status] || ''}>
                                  {statusLabels[event.status] || event.status}
                                </Badge>
                                <span className="text-sm text-gray-400">
                                  {new Date(event.timestamp).toLocaleString('pt-BR')}
                                </span>
                              </div>
                              <p className="font-medium text-white">{event.location}</p>
                              <p className="text-gray-300">{event.description}</p>
                            </div>
                          </div>
                          {index < packageData.trackingEvents.length - 1 && (
                            <div className="ml-1 w-0.5 h-4 bg-gray-600 mt-2"></div>
                          )}
                        </div>
                      ))}
                      {packageData.trackingEvents.length === 0 && (
                        <p className="text-gray-400 text-center py-4">
                          Nenhum evento de rastreamento registrado
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="currency" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <ArrowRightLeft className="w-5 h-5 text-green-400" />
                    Conversor de Moedas
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    Converta entre diferentes moedas com taxas atualizadas
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">Valor</label>
                    <Input
                      type="number"
                      placeholder="Digite o valor"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="bg-slate-700/50 border-slate-600 text-white placeholder-gray-400"
                    />
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-[1fr_auto_1fr] gap-4 items-end">
                      <div>
                        <label className="text-sm text-gray-400 mb-2 block">De</label>
                        <select
                          value={fromCurrency}
                          onChange={(e) => setFromCurrency(e.target.value)}
                          className="w-full p-2 bg-slate-700/50 border border-slate-600 text-white rounded-md"
                        >
                          <option value="BRL">BRL - Real Brasileiro</option>
                          {currencyRates.map(currency => (
                            <option key={currency.code} value={currency.code}>
                              {currency.flag} {currency.code} - {currency.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <Button
                        onClick={handleCurrenciesSwap}
                        variant="outline"
                        size="sm"
                        className="bg-slate-700/50 border-slate-600 text-white hover:bg-slate-600 h-10 w-10 p-0"
                        title="Inverter moedas"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </Button>
                      <div>
                        <label className="text-sm text-gray-400 mb-2 block">Para</label>
                        <select
                          value={toCurrency}
                          onChange={(e) => setToCurrency(e.target.value)}
                          className="w-full p-2 bg-slate-700/50 border border-slate-600 text-white rounded-md"
                        >
                          <option value="BRL">BRL - Real Brasileiro</option>
                          {currencyRates.map(currency => (
                            <option key={currency.code} value={currency.code}>
                              {currency.flag} {currency.code} - {currency.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                  <Button 
                    onClick={handleConvert} 
                    disabled={converting || !amount}
                    className="w-full bg-green-600 hover:bg-green-700"
                  >
                    {converting ? 'Convertendo...' : 'Converter'}
                  </Button>
                  {conversionResult !== null && (
                    <div className="mt-4 p-4 bg-green-500/20 border border-green-500 rounded-lg">
                      <p className="text-2xl font-bold text-green-400 text-center">
                        {formatCurrency(conversionResult, toCurrency)}
                      </p>
                      <p className="text-sm text-gray-300 text-center mt-1">
                        Taxa: 1 {fromCurrency} = {(1 / (fromCurrency === 'BRL' ? 
                          (currencyRates.find(c => c.code === toCurrency)?.rate || 1) : 
                          toCurrency === 'BRL' ? 
                          (currencyRates.find(c => c.code === fromCurrency)?.rate || 1) : 
                          1)).toFixed(4)} {toCurrency}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <DollarSign className="w-5 h-5 text-yellow-400" />
                    Taxas de Câmbio
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    Cotações atualizadas em tempo real
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {currencyRates.map(currency => (
                      <div key={currency.code} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{currency.flag}</span>
                          <div>
                            <p className="font-medium text-white">{currency.code}</p>
                            <p className="text-sm text-gray-400">{currency.name}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-white">R$ {currency.rate.toFixed(4)}</p>
                          <div className="flex items-center gap-1">
                            {currency.change > 0 ? (
                              <TrendingUp className="w-4 h-4 text-green-400" />
                            ) : (
                              <TrendingDown className="w-4 h-4 text-red-400" />
                            )}
                            <span className={`text-sm ${currency.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
                              {currency.change > 0 ? '+' : ''}{currency.change.toFixed(2)}%
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <History className="w-5 h-5 text-purple-400" />
                  Histórico de Conversões
                </CardTitle>
              </CardHeader>
              <CardContent>
                {conversionHistory.length > 0 ? (
                  <div className="space-y-3">
                    {conversionHistory.map(item => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                        <div>
                          <p className="font-medium text-white">
                            {formatCurrency(item.amount, item.fromCurrency)} → {formatCurrency(item.result, item.toCurrency)}
                          </p>
                          <p className="text-sm text-gray-400">
                            {item.fromCurrency} → {item.toCurrency} • Taxa: {item.rate.toFixed(4)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-400">
                            {new Date(item.timestamp).toLocaleString('pt-BR')}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400 text-center py-4">
                    Nenhuma conversão realizada ainda
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="markets" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <BarChart3 className="w-5 h-5 text-blue-400" />
                    Bolsa de Valores
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    Principais ações do mercado brasileiro
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {stockPrices.map(stock => (
                      <div key={stock.symbol} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                        <div>
                          <p className="font-medium text-white">{stock.symbol}</p>
                          <p className="text-sm text-gray-400">{stock.name}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-white">R$ {stock.price.toFixed(2)}</p>
                          <div className="flex items-center gap-1">
                            {stock.change > 0 ? (
                              <TrendingUp className="w-4 h-4 text-green-400" />
                            ) : (
                              <TrendingDown className="w-4 h-4 text-red-400" />
                            )}
                            <span className={`text-sm ${stock.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
                              {stock.change > 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent > 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%)
                            </span>
                          </div>
                          <p className="text-xs text-gray-400">
                            Vol: {formatNumber(stock.volume)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Bitcoin className="w-5 h-5 text-orange-400" />
                    Criptomoedas
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    Principais criptomoedas do mercado
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {cryptoPrices.map(crypto => (
                      <div key={crypto.symbol} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                        <div>
                          <p className="font-medium text-white">{crypto.symbol}</p>
                          <p className="text-sm text-gray-400">{crypto.name}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-white">R$ {formatNumber(crypto.price)}</p>
                          <div className="flex items-center gap-1">
                            {crypto.change > 0 ? (
                              <TrendingUp className="w-4 h-4 text-green-400" />
                            ) : (
                              <TrendingDown className="w-4 h-4 text-red-400" />
                            )}
                            <span className={`text-sm ${crypto.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
                              {crypto.change > 0 ? '+' : ''}{formatNumber(crypto.change)} ({crypto.changePercent > 0 ? '+' : ''}{crypto.changePercent.toFixed(2)}%)
                            </span>
                          </div>
                          <p className="text-xs text-gray-400">
                            Cap: {formatCrypto(crypto.marketCap)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Bell className="w-5 h-5 text-yellow-400" />
                      Alertas de Preço
                    </CardTitle>
                    <CardDescription className="text-gray-300">
                      Configure alertas para ser notificado sobre mudanças significativas
                    </CardDescription>
                  </div>
                  <Button 
                    onClick={() => setShowAlertModal(true)}
                    className="bg-yellow-600 hover:bg-yellow-700"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Novo Alerta
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="p-4 bg-slate-700/30 rounded-lg text-center">
                    <Bell className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                    <p className="font-medium text-white">Alertas Ativos</p>
                    <p className="text-2xl font-bold text-yellow-400">
                      {priceAlerts.filter(a => a.active).length}
                    </p>
                  </div>
                  <div className="p-4 bg-slate-700/30 rounded-lg text-center">
                    <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <p className="font-medium text-white">Alta Hoje</p>
                    <p className="text-2xl font-bold text-green-400">+2.5%</p>
                  </div>
                  <div className="p-4 bg-slate-700/30 rounded-lg text-center">
                    <TrendingDown className="w-8 h-8 text-red-400 mx-auto mb-2" />
                    <p className="font-medium text-white">Baixa Hoje</p>
                    <p className="text-2xl font-bold text-red-400">-1.2%</p>
                  </div>
                </div>

                {priceAlerts.length > 0 ? (
                  <div className="space-y-3">
                    <h3 className="text-lg font-medium text-white mb-3">Seus Alertas</h3>
                    {priceAlerts.map(alert => (
                      <div key={alert.id} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-white">{alert.symbol}</span>
                            <Badge className={
                              alert.type === 'crypto' 
                                ? 'bg-orange-500/20 text-orange-400 border-orange-500' 
                                : 'bg-blue-500/20 text-blue-400 border-blue-500'
                            }>
                              {alert.type === 'crypto' ? 'Crypto' : 'Ação'}
                            </Badge>
                            <Badge className={
                              alert.triggeredAt 
                                ? 'bg-green-500/20 text-green-400 border-green-500' 
                                : alert.active 
                                  ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500' 
                                  : 'bg-gray-500/20 text-gray-400 border-gray-500'
                            }>
                              {alert.triggeredAt ? 'Disparado' : alert.active ? 'Ativo' : 'Inativo'}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-300">{alert.name}</p>
                          <p className="text-sm text-gray-400">
                            Alertar quando preço {alert.condition === 'above' ? 'acima de' : 'abaixo de'} R$ {alert.targetPrice.toFixed(2)}
                          </p>
                          <p className="text-xs text-gray-500">
                            Preço atual: R$ {alert.currentPrice.toFixed(2)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleToggleAlert(alert.id)}
                            className={alert.active ? 'border-red-500 text-red-400 hover:bg-red-500' : 'border-green-500 text-green-400 hover:bg-green-500'}
                          >
                            {alert.active ? 'Desativar' : 'Ativar'}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteAlert(alert.id)}
                            className="border-red-500 text-red-400 hover:bg-red-500 hover:text-white"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-400">Nenhum alerta configurado</p>
                    <p className="text-sm text-gray-500 mt-1">Clique em "Novo Alerta" para criar seu primeiro alerta</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Modal para criar novo alerta */}
      {showAlertModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="bg-slate-800 border-slate-700 w-full max-w-md">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-white flex items-center gap-2">
                  <Settings className="w-5 h-5 text-yellow-400" />
                  Configurar Alerta de Preço
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAlertModal(false)}
                  className="text-gray-400 hover:text-white hover:bg-slate-700"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Tipo de Ativo</label>
                <select
                  value={newAlert.type}
                  onChange={(e) => setNewAlert(prev => ({ ...prev, type: e.target.value as 'stock' | 'crypto' }))}
                  className="w-full p-2 bg-slate-700/50 border border-slate-600 text-white rounded-md"
                >
                  <option value="stock">Ação</option>
                  <option value="crypto">Criptomoeda</option>
                </select>
              </div>
              
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Ativo</label>
                <select
                  value={newAlert.symbol}
                  onChange={(e) => {
                    const selectedAsset = [...(newAlert.type === 'stock' ? stockPrices : cryptoPrices)]
                      .find(asset => asset.symbol === e.target.value)
                    if (selectedAsset) {
                      setNewAlert(prev => ({ 
                        ...prev, 
                        symbol: selectedAsset.symbol,
                        name: selectedAsset.name
                      }))
                    }
                  }}
                  className="w-full p-2 bg-slate-700/50 border border-slate-600 text-white rounded-md"
                >
                  <option value="">Selecione um ativo</option>
                  {(newAlert.type === 'stock' ? stockPrices : cryptoPrices).map(asset => (
                    <option key={asset.symbol} value={asset.symbol}>
                      {asset.symbol} - {asset.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-2 block">Condição</label>
                <select
                  value={newAlert.condition}
                  onChange={(e) => setNewAlert(prev => ({ ...prev, condition: e.target.value as 'above' | 'below' }))}
                  className="w-full p-2 bg-slate-700/50 border border-slate-600 text-white rounded-md"
                >
                  <option value="above">Acima de</option>
                  <option value="below">Abaixo de</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-2 block">Preço Alvo (R$)</label>
                <Input
                  type="number"
                  step="0.01"
                  placeholder="Digite o preço alvo"
                  value={newAlert.targetPrice || ''}
                  onChange={(e) => setNewAlert(prev => ({ ...prev, targetPrice: parseFloat(e.target.value) || 0 }))}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder-gray-400"
                />
              </div>

              {newAlert.symbol && (
                <div className="p-3 bg-slate-700/30 rounded-lg">
                  <p className="text-sm text-gray-300">
                    Preço atual de {newAlert.symbol}: R$ {
                      [...stockPrices, ...cryptoPrices].find(a => a.symbol === newAlert.symbol)?.price.toFixed(2) || '0.00'
                    }
                  </p>
                </div>
              )}

              <div className="flex gap-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowAlertModal(false)}
                  className="flex-1 border-slate-600 text-gray-300 hover:bg-slate-700"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleAddAlert}
                  disabled={!newAlert.symbol || !newAlert.targetPrice || newAlert.targetPrice <= 0}
                  className="flex-1 bg-yellow-600 hover:bg-yellow-700"
                >
                  Criar Alerta
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}