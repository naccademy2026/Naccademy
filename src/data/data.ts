// data.js
// import instructorProfileImage from '../assets/images/i.jpg';

export const coursesData = [
  {
    id: 1,
    courseCode: "Course code",
    title: "JAVA",
    date: "22 - Aug - 2025",
    image:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=500&h=300&fit=crop",
    instructors: [
      {
        id: "inst1",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop",
      },
      {
        id: "inst2",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop",
      },
      {
        id: "inst3",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop",
      },
    ],
    batches: [
      {
        batchCode: "JAVA001",
        batchName: "Java Fundamentals",
        sessionDate: "25-Aug-2025",
        time: "10:00 AM",
        status: "completed",
        students: 25,
        sessionLink: "https://meet.google.com/abc-defg-hij",
      },
      {
        batchCode: "JAVA002",
        batchName: "Advanced Java",
        sessionDate: "26-Aug-2025",
        time: "2:00 PM",
        status: "In-progress",
        students: 18,
        sessionLink: "https://meet.google.com/xyz-abcd-efg",
      },
    ],
  },
  {
    id: 2,
    courseCode: "SQL",
    title: "SQL",
    date: "22 - Aug - 2025",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
    instructors: [
      {
        id: "inst4",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop",
      },
      {
        id: "inst5",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop",
      },
      {
        id: "inst6",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop",
      },
    ],
    batches: [
      {
        batchCode: "SQL001",
        batchName: "SQL Basics",
        sessionDate: "23-Aug-2025",
        time: "11:00 AM",
        status: "In-progress",
        students: 30,
        sessionLink: "https://meet.google.com/sql-test-abc",
      },
    ],
  },
];

// Default static data used by Create Batch popup
export const defaultBatchValues = {
  defaultSessionLink: "https://meet.google.com/xyz-abcd-efg",
  defaultBatchLink: "https://chat.whatsapp.com/nAcademy-LearningHub-Invite",
  defaultStatusList: ["Yet to Start", "In-progress", "Completed"]
};

export const instructorProfileData = {
  name: "Aleena",
  role: "Instructor",
  rating: 4.0,
  profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  description: "Lorem ipsum dolor sit amet consectetur. Commodo eleifend pulvinar consectetur dui dui feugiat ante nulla.",
  subjects: "Java, Python, Javascript",
  courses: {
    studentsTaught: 3,
    totalAssignmentsCreated: 10,
    totalMockInterview: 41
  }
};
// ...existing code...

export const attendanceData = {
  courses: [
    {
      title: "JAVA",
      code: "JAVA",
      date: "22 - Aug - 2025",
      image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=500&h=300&fit=crop",
    },
    {
      title: "SQL",
      code: "SQL",
      date: "21 - Aug - 2025",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
    },
  ],
};

export const courseAttendanceDetails = {
  JAVA: {
    bannerImage: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=500&h=300&fit=crop",
    students: [
      { id: 1, name: "John Doe", email: "john@gmail.com", total: 20, attended: 18 },
      { id: 2, name: "Emma Watson", email: "emma@gmail.com", total: 20, attended: 16 },
      { id: 3, name: "Alex Carter", email: "alex@gmail.com", total: 20, attended: 19 },
      { id: 4, name: "Sarah Smith", email: "sarah@gmail.com", total: 20, attended: 20 },
      { id: 5, name: "Michael Brown", email: "michael@gmail.com", total: 20, attended: 15 },
    ],
  },
  SQL: {
    bannerImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
    students: [
      { id: 1, name: "Lisa Johnson", email: "lisa@gmail.com", total: 18, attended: 17 },
      { id: 2, name: "David Lee", email: "david@gmail.com", total: 18, attended: 14 },
      { id: 3, name: "Emma Watson", email: "emma@gmail.com", total: 18, attended: 18 },
    ],
  },
};
export const feedbackData = [
  {
    id: 1,
    name: "Anil P",
    date: "1 Nov, 2025",
    rating: 4,
    feedback: `
      The instructor demonstrated excellent subject knowledge and ensured
      every student understood the material.
      They provided practical examples that made learning more relatable.
      A very professional and supportive teaching experience.
    `,
  },
  {
    id: 2,
    name: "Prem",
    date: "26 Nov, 2025",
    rating: 3,
    feedback: `
      The instructor created an interactive and motivating learning environment.
      Doubt-clearing was handled patiently, and complex topics were simplified well.
      The overall course experience was smooth and valuable.
    `,
  },
];
// src/data/data.ts

export interface Material {
  id: number;
  title: string;
  uploadDate: string;
  icon: string; // not used anymore but kept for compatibility
}

export const materialsData: Material[] = [
  {
    id: 1,
    title: "JAVA",
    uploadDate: "12/12/2025",
    icon: "📘"
  },
  {
    id: 2,
    title: "Python Basics",
    uploadDate: "10/12/2025",
    icon: "📘"
  },
  {
    id: 3,
    title: "React Notes",
    uploadDate: "08/12/2025",
    icon: "📘"
  }
];
export const peopleData = {
  instructors: [
    {
      id: 1,
      name: "Shalini K",
      avatar: null,  // no image → show initial
    },
    {
      id: 2,
      name: "Jane Miller",
      avatar: null,
    },
  ],

  students: [
    {
      id: 1,
      name: "Aleena Jose",
      avatar: "https://randomuser.me/api/portraits/women/65.jpg"
    },
    {
      id: 2,
      name: "Maria Reddy",
      avatar: null
    },
    {
      id: 3,
      name: "Maria Reddy",
      avatar: null
    },
    {
      id: 4,
      name: "Maria Reddy",
      avatar: null
    },
    {
      id: 5,
      name: "Maria Reddy",
      avatar: null
    }
  ]
};

