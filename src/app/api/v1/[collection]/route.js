import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import { modelsMap } from '@/models/Schemas';

const getModel = (colKey) => {
  if (!colKey) return null;
  return modelsMap[colKey] || modelsMap[colKey.toLowerCase()];
};

// GET /api/v1/[collection]
export async function GET(request, { params }) {
  try {
    await connectToDatabase();
    const { collection } = await params;
    const Model = getModel(collection);

    if (!Model) {
      return NextResponse.json({ success: false, message: `Collection '${collection}' not found.` }, { status: 404 });
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const status = searchParams.get('status');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '100');

    const query = { isDeleted: false };
    if (status && status !== 'All') {
      query.status = status;
    }

    if (search) {
      const searchRegex = new RegExp(search, 'i');
      query.$or = [
        { code: searchRegex },
        { name: searchRegex },
        { fullName: searchRegex },
        { companyName: searchRegex },
        { buyerName: searchRegex },
        { supplierName: searchRegex },
        { customerName: searchRegex },
        { styleName: searchRegex },
        { sku: searchRegex },
        { poNumber: searchRegex },
        { soNumber: searchRegex },
        { orderNo: searchRegex },
        { employeeId: searchRegex }
      ];
    }

    const skip = (page - 1) * limit;
    const documents = await Model.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit);
    const total = await Model.countDocuments(query);

    return NextResponse.json({
      success: true,
      data: documents,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

// POST /api/v1/[collection]
export async function POST(request, { params }) {
  try {
    await connectToDatabase();
    const { collection } = await params;
    const Model = getModel(collection);

    if (!Model) {
      return NextResponse.json({ success: false, message: `Collection '${collection}' not found.` }, { status: 404 });
    }

    const body = await request.json();
    const doc = new Model(body);
    await doc.save();

    return NextResponse.json({ success: true, data: doc, message: 'Record created successfully.' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 400 });
  }
}
