import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { trackingCode: string } }
) {
  try {
    const { trackingCode } = params
    
    const packageData = await db.package.findUnique({
      where: { trackingCode },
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
    
    if (!packageData) {
      return NextResponse.json(
        { success: false, error: 'Package not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({
      success: true,
      data: packageData
    })
  } catch (error) {
    console.error('Error fetching package:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch package' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { trackingCode: string } }
) {
  try {
    const { trackingCode } = params
    const body = await request.json()
    
    const existingPackage = await db.package.findUnique({
      where: { trackingCode }
    })
    
    if (!existingPackage) {
      return NextResponse.json(
        { success: false, error: 'Package not found' },
        { status: 404 }
      )
    }
    
    const updateData: any = {}
    const allowedFields = [
      'carrier', 'origin', 'destination', 'weight', 'dimensions',
      'value', 'description', 'estimatedDelivery', 'actualDelivery', 'status'
    ]
    
    allowedFields.forEach(field => {
      if (body[field] !== undefined) {
        if (field === 'estimatedDelivery' || field === 'actualDelivery') {
          updateData[field] = body[field] ? new Date(body[field]) : null
        } else {
          updateData[field] = body[field]
        }
      }
    })
    
    const updatedPackage = await db.package.update({
      where: { trackingCode },
      data: updateData,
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
      data: updatedPackage
    })
  } catch (error) {
    console.error('Error updating package:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update package' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { trackingCode: string } }
) {
  try {
    const { trackingCode } = params
    
    const existingPackage = await db.package.findUnique({
      where: { trackingCode }
    })
    
    if (!existingPackage) {
      return NextResponse.json(
        { success: false, error: 'Package not found' },
        { status: 404 }
      )
    }
    
    await db.trackingEvent.deleteMany({
      where: { packageId: existingPackage.id }
    })
    
    await db.package.delete({
      where: { trackingCode }
    })
    
    return NextResponse.json({
      success: true,
      message: 'Package deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting package:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete package' },
      { status: 500 }
    )
  }
}