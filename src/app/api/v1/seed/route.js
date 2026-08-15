import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import { seedDatabase } from '@/seed/seedData';

export async function POST() {
  try {
    await connectToDatabase();
    await seedDatabase(true);
    return NextResponse.json({ success: true, message: 'Database successfully seeded with all 30 collections.' });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
