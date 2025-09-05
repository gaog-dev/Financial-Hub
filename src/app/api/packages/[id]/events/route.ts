import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const body = await request.json()
    
    const { status, location, description } = body
    
    if (!status || !location || !description) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }
    
    const packageData = await db.package.findUnique({
      where: { id }
    })
    
    if (!packageData) {
      return NextResponse.json(
        { success: false, error: 'Package not found' },
        { status: 404 }
      )
    }
    
    const trackingEvent = await db.trackingEvent.create({
      data: {
        status: status as any,
        location,
        description,
        packageId: id
      }
    })
    
    await db.package.update({
      where: { id },
      data: {
        status: status as any,
        updatedAt: new Date()
      }
    })
    
    return NextResponse.json({
      success: true,
      data: trackingEvent
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating tracking event:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create tracking event' },
      { status: 500 }
    )
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    
    const packageData = await db.package.findUnique({
      where: { id }
    })
    
    if (!packageData) {
      return NextResponse.json(
        { success: false, error: 'Package not found' },
        { status: 404 }
      )
    }
    
    const trackingEvents = await db.trackingEvent.findMany({
      where: { packageId: id },
      orderBy: {
        timestamp: 'desc'
      }
    })
    
    return NextResponse.json({
      success: true,
      data: trackingEvents
    })
  } catch (error) {
    console.error('Error fetching tracking events:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch tracking events' },
      { status: 500 }
    )
  }
}