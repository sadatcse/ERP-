import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import { modelsMap } from '@/models/Schemas';
import { handleLogin } from '@/app/api/v1/login/route';

const getModel = (colKey) => {
  if (!colKey) return null;
  return modelsMap[colKey] || modelsMap[colKey.toLowerCase()];
};

// POST /api/v1/[collection]/[id] (e.g. /api/v1/auth/login)
export async function POST(request, { params }) {
  const { collection, id } = await params;
  if (collection === 'auth' && id === 'login') {
    return handleLogin(request);
  }
  return NextResponse.json({ success: false, message: `POST method not supported on ${collection}/${id}` }, { status: 405 });
}

// GET /api/v1/[collection]/[id]
export async function GET(request, { params }) {
  try {
    await connectToDatabase();
    const { collection, id } = await params;
    const Model = getModel(collection);

    if (!Model) return NextResponse.json({ success: false, message: 'Collection not found.' }, { status: 404 });

    const doc = await Model.findOne({ _id: id, isDeleted: false });
    if (!doc) return NextResponse.json({ success: false, message: 'Record not found.' }, { status: 404 });

    return NextResponse.json({ success: true, data: doc });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

// PUT /api/v1/[collection]/[id]
export async function PUT(request, { params }) {
  try {
    await connectToDatabase();
    const { collection, id } = await params;
    const Model = getModel(collection);

    if (!Model) return NextResponse.json({ success: false, message: 'Collection not found.' }, { status: 404 });

    const body = await request.json();
    const updatedDoc = await Model.findByIdAndUpdate(id, body, { new: true, runValidators: true });
    if (!updatedDoc) return NextResponse.json({ success: false, message: 'Record not found.' }, { status: 404 });

    return NextResponse.json({ success: true, data: updatedDoc, message: 'Record updated successfully.' });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 400 });
  }
}

// DELETE /api/v1/[collection]/[id]
export async function DELETE(request, { params }) {
  try {
    await connectToDatabase();
    const { collection, id } = await params;
    const Model = getModel(collection);

    if (!Model) return NextResponse.json({ success: false, message: 'Collection not found.' }, { status: 404 });

    const deletedDoc = await Model.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
    if (!deletedDoc) return NextResponse.json({ success: false, message: 'Record not found.' }, { status: 404 });

    return NextResponse.json({ success: true, message: 'Record soft deleted successfully.' });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
