// data.js
// import instructorProfileImage from '../assets/images/i.jpg';

export const coursesData = [
  {
    id: 1,
    courseCode: "JAVA",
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
        status: "Active",
        students: 25,
        sessionLink: "https://meet.google.com/abc-defg-hij",
      },
      {
        batchCode: "JAVA002",
        batchName: "Advanced Java",
        sessionDate: "26-Aug-2025",
        time: "2:00 PM",
        status: "Scheduled",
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
        status: "Active",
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