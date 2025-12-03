// data.js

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
