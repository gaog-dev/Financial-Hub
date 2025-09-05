import { db } from '@/lib/db'

async function main() {
  console.log('Seeding database...')

  const package1 = await db.package.create({
    data: {
      trackingCode: 'BR123456789BR',
      carrier: 'Correios',
      status: 'IN_TRANSIT',
      origin: 'São Paulo, SP',
      destination: 'Rio de Janeiro, RJ',
      weight: 2.5,
      dimensions: '30x20x10',
      value: 150.00,
      description: 'Eletrônicos',
      estimatedDelivery: new Date('2024-12-25'),
      trackingEvents: {
        create: [
          {
            status: 'PENDING',
            location: 'São Paulo, SP',
            description: 'Encomenda registrada'
          },
          {
            status: 'PICKED_UP',
            location: 'São Paulo, SP',
            description: 'Encomenda coletada pela transportadora'
          },
          {
            status: 'IN_TRANSIT',
            location: 'São Paulo, SP',
            description: 'Encomenda em trânsito para o destino'
          }
        ]
      }
    }
  })

  const package2 = await db.package.create({
    data: {
      trackingCode: 'BR987654321BR',
      carrier: 'Sedex',
      status: 'OUT_FOR_DELIVERY',
      origin: 'Belo Horizonte, MG',
      destination: 'Brasília, DF',
      weight: 1.0,
      dimensions: '25x15x8',
      value: 89.90,
      description: 'Livros e materiais de escritório',
      estimatedDelivery: new Date('2024-12-20'),
      trackingEvents: {
        create: [
          {
            status: 'PENDING',
            location: 'Belo Horizonte, MG',
            description: 'Encomenda registrada'
          },
          {
            status: 'PICKED_UP',
            location: 'Belo Horizonte, MG',
            description: 'Encomenda coletada pela transportadora'
          },
          {
            status: 'IN_TRANSIT',
            location: 'Belo Horizonte, MG',
            description: 'Encomenda em trânsito para o destino'
          },
          {
            status: 'OUT_FOR_DELIVERY',
            location: 'Brasília, DF',
            description: 'Saiu para entrega no endereço final'
          }
        ]
      }
    }
  })

  const package3 = await db.package.create({
    data: {
      trackingCode: 'BR456789123BR',
      carrier: 'PAC',
      status: 'DELIVERED',
      origin: 'Porto Alegre, RS',
      destination: 'Curitiba, PR',
      weight: 5.0,
      dimensions: '40x30x20',
      value: 299.99,
      description: 'Roupas e acessórios',
      estimatedDelivery: new Date('2024-12-15'),
      actualDelivery: new Date('2024-12-14'),
      trackingEvents: {
        create: [
          {
            status: 'PENDING',
            location: 'Porto Alegre, RS',
            description: 'Encomenda registrada'
          },
          {
            status: 'PICKED_UP',
            location: 'Porto Alegre, RS',
            description: 'Encomenda coletada pela transportadora'
          },
          {
            status: 'IN_TRANSIT',
            location: 'Porto Alegre, RS',
            description: 'Encomenda em trânsito para o destino'
          },
          {
            status: 'OUT_FOR_DELIVERY',
            location: 'Curitiba, PR',
            description: 'Saiu para entrega no endereço final'
          },
          {
            status: 'DELIVERED',
            location: 'Curitiba, PR',
            description: 'Encomenda entregue com sucesso'
          }
        ]
      }
    }
  })

  const package4 = await db.package.create({
    data: {
      trackingCode: 'BR789123456BR',
      carrier: 'Correios',
      status: 'DELAYED',
      origin: 'Salvador, BA',
      destination: 'Fortaleza, CE',
      weight: 3.2,
      dimensions: '35x25x15',
      value: 199.50,
      description: 'Produtos de beleza',
      estimatedDelivery: new Date('2024-12-18'),
      trackingEvents: {
        create: [
          {
            status: 'PENDING',
            location: 'Salvador, BA',
            description: 'Encomenda registrada'
          },
          {
            status: 'PICKED_UP',
            location: 'Salvador, BA',
            description: 'Encomenda coletada pela transportadora'
          },
          {
            status: 'IN_TRANSIT',
            location: 'Salvador, BA',
            description: 'Encomenda em trânsito para o destino'
          },
          {
            status: 'DELAYED',
            location: 'Recife, PE',
            description: 'Entrega atrasada devido a condições climáticas'
          }
        ]
      }
    }
  })

  console.log('Database seeded successfully!')
  console.log('Sample tracking codes:')
  console.log('- BR123456789BR (In Transit)')
  console.log('- BR987654321BR (Out for Delivery)')
  console.log('- BR456789123BR (Delivered)')
  console.log('- BR789123456BR (Delayed)')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })