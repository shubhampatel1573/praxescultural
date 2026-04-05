const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxZZjwURWK9PQGFbuQpq3J12SSTPMx_iEDVGWLnyydBDK0oVHGUadXFkfjHGjVc254Ztg/exec";

export type FamilyMember = {
  relation: string;
  fullName: string;
  aadharNo: string;
};

export type RegistrationData = {
  fullName: string;
  enrollmentNo: string;
  department: string;
  semester: string;
  email: string;
  phone: string;
  familyMembers: FamilyMember[];
  tickets: number;
};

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

function getNextTicketId(): string {
  const randomNum = Math.floor(1000 + Math.random() * 9000).toString();
  return `culture-${randomNum}`;
}

export async function submitRegistration(data: RegistrationData) {
  const errorMsg = validateData(data);
  if (errorMsg) {
    throw new Error(errorMsg);
  }

  const newTicketId = getNextTicketId();
  const timestamp = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'medium'
  });

  const studentRow = [
    newTicketId,
    data.fullName,
    "Student",
    "",
    data.enrollmentNo,
    data.department,
    data.semester,
    data.email,
    data.phone,
    data.tickets.toString(),
    timestamp
  ];

  const combinedRows = [studentRow];

  if (data.familyMembers && data.familyMembers.length > 0) {
    data.familyMembers.forEach(fm => {
      combinedRows.push([
        newTicketId,
        fm.fullName,
        fm.relation,
        fm.aadharNo,
        data.enrollmentNo,
        "",
        "",
        data.email,
        "",
        "",
        ""
      ]);
    });
  }

  const payload = {
    rows: combinedRows
  };

  if (GOOGLE_SCRIPT_URL) {
    try {
      const scriptResponse = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain' 
        },
        body: JSON.stringify(payload)
      });
      if (!scriptResponse.ok) {
         console.warn("Google script responded with an error.", scriptResponse.status);
      }
    } catch (e) {
      console.warn("Network error to Google Script: ", e);
    }
  }

  const generatedTime = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short'
  });

  return {
    success: true,
    ticketId: newTicketId,
    eventDate: generatedTime
  };
}
