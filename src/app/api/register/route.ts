import { NextResponse } from "next/server";

// TODO: Replace this URL with your deployed Google Apps Script Web App URL
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxZZjwURWK9PQGFbuQpq3J12SSTPMx_iEDVGWLnyydBDK0oVHGUadXFkfjHGjVc254Ztg/exec";

// Define a type for our incoming form data
type FamilyMember = {
  relation: string;
  fullName: string;
  aadharNo: string;
};

type RegistrationData = {
  fullName: string;
  enrollmentNo: string;
  department: string;
  semester: string;
  email: string;
  phone: string;
  familyMembers: FamilyMember[];
  tickets: number;
};

// Validate the input data
function validateData(data: RegistrationData) {
  if (!data.fullName || !data.enrollmentNo || !data.department || !data.semester || !data.email || !data.phone) {
    return "All fields are required.";
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    return "Invalid email address.";
  }
  return null;
}

// Generate the next unique Ticket ID
function getNextTicketId(): string {
  const randomNum = Math.floor(1000 + Math.random() * 9000).toString(); // 4 digits 1000-9999
  return `culture-${randomNum}`;
}

export async function POST(request: Request) {
  try {
    const data: RegistrationData = await request.json();

    const errorMsg = validateData(data);
    if (errorMsg) {
      return NextResponse.json({ error: errorMsg }, { status: 400 });
    }

    const newTicketId = getNextTicketId();
    const timestamp = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'medium'
    });

    // Construct the rows for Google Sheets mapping logic you requested
    // Row 1: Base Student
    const studentRow = [
      newTicketId,               // Ticket ID
      data.fullName,             // Name
      "Student",                 // Relation
      "",                        // Aadhar No (blank for student)
      data.enrollmentNo,         // Enrollment No
      data.department,           // Department
      data.semester,             // Semester
      data.email,                // Email
      data.phone,                // Phone
      data.tickets.toString(),   // Total Tickets
      timestamp                  // Timestamp
    ];

    const combinedRows = [studentRow];

    // Append subsequent rows if there are family members
    if (data.familyMembers && data.familyMembers.length > 0) {
      data.familyMembers.forEach(fm => {
        combinedRows.push([
          newTicketId,           // Same Ticket ID
          fm.fullName,           // Family Member Name
          fm.relation,           // Relation
          fm.aadharNo,           // Family Member Aadhar No.
          data.enrollmentNo,     // Same Enrollment No.
          "",                    // Blank Department
          "",                    // Blank Semester
          data.email,            // Same Email ID
          "",                    // Blank Phone
          "",                    // Blank Total Tickets
          ""                     // Blank Timestamp
        ]);
      });
    }

    // Create the exact payload expected by our new Google Apps Script
    const payload = {
      rows: combinedRows
    };

    // Forward the data to Google Apps Script
    if (GOOGLE_SCRIPT_URL) {
      const scriptResponse = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!scriptResponse.ok) {
        console.warn("Google script responded with an error.", scriptResponse.status);
      }
    }

    // Generate real time logic for the final Ticket image
    const generatedTime = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short'
    });

    return NextResponse.json({
      success: true,
      ticketId: newTicketId,
      eventDate: generatedTime
    }, { status: 201 });

  } catch (error: any) {
    console.error("Error saving registration:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
