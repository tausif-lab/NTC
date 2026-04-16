import { NextResponse } from "next/server";
import {connect} from "../../../../../config/config";
import workerques from "../../../../../model/workerque";

export async function PATCH(req: Request) {
  try {
    await connect();

    const body = await req.json();
    const { questionId, status } = body;

    if (!questionId || !status) {
      return NextResponse.json(
        { success: false, message: "questionId and status are required" },
        { status: 400 }
      );
    }

    if (!["approved", "rejected"].includes(status)) {
      return NextResponse.json(
        { success: false, message: "Invalid status" },
        { status: 400 }
      );
    }

    const updated = await workerques.findOneAndUpdate(
      { questionId },
      { approvalStatus: status },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Question not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Question ${status}`,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
