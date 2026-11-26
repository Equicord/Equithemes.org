import { ErrorHandler } from "@lib/errorHandler";
import type { NextApiRequest, NextApiResponse } from "next";

const endpoints = {
    "/themes": ["GET"],
    "/themes/:id": ["GET", "PUT", "DELETE"],
    "/:id": ["GET"],
    "/get/:id": ["GET"],
    "/get/submissions": ["GET"],
    "/download/:id": ["GET"],
    "/thumbnail/:name": ["GET"],
    "/preview": ["GET"],
    "/preview/screenshot": ["GET"],
    "/parse-source": ["POST"],
    "/likes/get": ["GET"],
    "/likes/add": ["POST"],
    "/likes/remove": ["POST"],
    "/submit/theme": ["POST"],
    "/user/auth": ["GET"],
    "/user/isAuthed": ["GET"],
    "/user/isValid": ["POST"],
    "/user/findUserByToken": ["GET"],
    "/user/themes": ["POST"],
    "/user/links": ["POST"],
    "/user/notifications": ["GET"],
    "/user/notifications/mark-read": ["POST"],
    "/user/refresh": ["POST"],
    "/user/logout": ["POST"],
    "/user/revoke": ["DELETE"],
    "/user/delete": ["DELETE"]
};

async function GET(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== "GET") {
        return res.status(405).json({ message: "Method not allowed", wants: "GET" });
    }

    res.status(200).json({ endpoints });
}

export default ErrorHandler(GET);
