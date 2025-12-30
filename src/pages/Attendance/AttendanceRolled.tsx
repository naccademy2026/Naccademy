import React, { useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

/* ================= IMAGES ================= */
import imgTest from "../../assets/images/image_test.svg";
import imgDiploma from "../../assets/images/image_diploma.svg";
import imgJavaFS from "../../assets/images/image_java_fullstack.svg";
import imgJavaOld from "../../assets/images/image_javafull.svg";

/* ================= TYPES ================= */
type Course = {
  id: string;
  img: string;
  title: string;
  percent: string;
};

/* ================= STYLES ================= */

const Page = styled.div`
  background: #f6f6f6;
  padding: 24px;
  display: flex;
  justify-content: center;
`;

const Card = styled.div`
  width: 100%;
  max-width: 980px;
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
`;

const Title = styled.h2`
  font-size: 18px;
  font-weight: 600;
  margin: 0;
`;

const Filter = styled.select`
  background: #f2f2f2;
  border: none;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 12px;
`;

const SectionTitle = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: #888;
  margin: 14px 0 8px;
`;

const CourseRow = styled.div`
  border: 1px solid #eeeeee;
  border-radius: 10px;
  padding: 12px 14px;
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;

  &:hover {
    background: #fafafa;
  }
`;

const Left = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  img {
    width: 52px;
    height: 52px;
    border-radius: 8px;
    object-fit: cover;
  }
`;

const CourseName = styled.p`
  font-size: 14px;
  font-weight: 500;
  margin: 0;
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

const Percent = styled.span`
  font-size: 14px;
  font-weight: 600;
`;

/* ================= DATA ================= */

const presentCourses: Course[] = [
  {
    id: "test",
    img: imgTest,
    title: "Professional Starter: Software Testing (Java)",
    percent: "89%",
  },
  {
    id: "diploma",
    img: imgDiploma,
    title: "Diploma in Software Testing",
    percent: "89%",
  },
  {
    id: "javafs",
    img: imgJavaFS,
    title: "Professional Starter Development: Java Full Stack",
    percent: "89%",
  },
];

const previousCourses: Course[] = [
  {
    id: "javafs-old",
    img: imgJavaOld,
    title: "Professional Starter Development: Java Full Stack",
    percent: "89%",
  },
];

/* ================= COMPONENT ================= */

const AttendanceRolled: React.FC = () => {
  const [filter, setFilter] = useState<"All" | "Present" | "Previous">("All");
  const navigate = useNavigate();

  const renderCourse = (course: Course) => (
    <CourseRow
      key={course.id}
      role="button"
      tabIndex={0}
      onClick={() =>
        navigate(`/attendance/rolled/details/${course.id}`)
      }
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          navigate(`/attendance/rolled/details/${course.id}`);
        }
      }}
    >
      <Left>
        <img src={course.img} alt={course.title} />
        <CourseName>{course.title}</CourseName>
      </Left>

      <Right>
        <Percent>{course.percent}</Percent>
        <span aria-hidden="true">⌄</span>
      </Right>
    </CourseRow>
  );

  return (
    <Page>
      <Card>
        <HeaderRow>
          <Title>Attendance</Title>
          <Filter
            value={filter}
            onChange={(e) =>
              setFilter(e.target.value as "All" | "Present" | "Previous")
            }
          >
            <option value="All">All</option>
            <option value="Present">Present</option>
            <option value="Previous">Previous</option>
          </Filter>
        </HeaderRow>

        {(filter === "All" || filter === "Present") && (
          <>
            <SectionTitle>Present</SectionTitle>
            {presentCourses.map(renderCourse)}
          </>
        )}

        {(filter === "All" || filter === "Previous") && (
          <>
            <SectionTitle>Previous</SectionTitle>
            {previousCourses.map(renderCourse)}
          </>
        )}
      </Card>
    </Page>
  );
};

export default AttendanceRolled;
