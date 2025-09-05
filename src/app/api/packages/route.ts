import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const status = searchParams.get('status')
    
    const skip = (page - 1) * limit
    
    const where = status ? { status: status as any } : {}
    
    const [packages, total] = await Promise.all([
      db.package.findMany({
        where,
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true
            }
          },
          trackingEvents: {
            orderBy: {
              timestamp: 'desc'
            },
            take: 1
          }
        },
        orderBy: {
          createdAt: 'desc'
        },
        skip,
        take: limit
      }),
      db.package.count({ where })
    ])
    
    return NextResponse.json({
      success: true,
      data: packages,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching packages:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch packages' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const {
      trackingCode,
      carrier,
      origin,
      destination,
      weight,
      dimensions,
      value,
      description,
      estimatedDelivery,
      userId
    } = body
    
    if (!trackingCode || !carrier || !origin || !destination) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }
    
    const existingPackage = await db.package.findUnique({
      where: { trackingCode }
    })
    
    if (existingPackage) {
      return NextResponse.json(
        { success: false, error: 'Package with this tracking code already exists' },
        { status: 400 }
      )
    }
    
    const newPackage = await db.package.create({
      data: {
        trackingCode,
        carrier,
        origin,
        destination,
        weight,
        dimensions,
        value,
        description,
        estimatedDelivery: estimatedDelivery ? new Date(estimatedDelivery) : null,
        userId
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        trackingEvents: {
          orderBy: {
            timestamp: 'desc'
          }
        }
      }
    })
    
    return NextResponse.json({
      success: true,
      data: newPackage
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating package:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create package' },
      { status: 500 }
    )
  }
}