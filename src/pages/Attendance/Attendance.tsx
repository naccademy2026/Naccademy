import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

import attendanceHero from "../../assets/images/image_attendance.svg";
import imgCyber from "../../assets/images/image_cs.svg";
import imgJava from "../../assets/images/image_pj.svg";
import imgPython from "../../assets/images/image_pp.svg";

const Container = styled.div`
  padding: 20px 40px;
  background: #ffffff;
`;

const Header = styled.div`
  margin-bottom: 35px;

  h2 {
    font-size: 22px;
    font-weight: 700;
    color: #000;
  }

  p {
    font-size: 14px;
    margin-top: 6px;
    color: #555;
  }
`;

const HeroImage = styled.img`
  width: 250px;
  margin-top: 15px;
  display: block;
`;

const CoursesHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  h3 {
    font-size: 18px;
    font-weight: 600;
  }

  button {
    background: none;
    border: none;
    color: #007bff;
    cursor: pointer;
    font-size: 14px;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const CourseList = styled.div`
  display: flex;
  gap: 25px;
  margin-top: 20px;
  flex-wrap: wrap;
`;

const CourseCard = styled.div`
  width: 250px;
  padding: 10px;
  background: #ffffff;
  border: 1px solid #eaeaea;
  border-radius: 12px;
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.06);

  img {
    width: 90%;
    height: 125px;
    object-fit: cover;
    border-radius: 10px;
    align-self: center;
  }

  h4 {
    font-size: 15px;
    margin-top: 12px;
    font-weight: 600;
  }

  p {
    margin-top: 6px;
    font-size: 13px;
    color: #444;
  }
`;

const Badge = styled.span`
  background: #dfffe0;
  color: #008a0e;
  padding: 4px 12px;
  font-size: 12px;
  border-radius: 6px;
  font-weight: 600;
  display: inline-block;
  margin-top: 12px;
`;

const EnrollButton = styled.button`
  width: 100%;
  padding: 8px 0;
  margin-top: 12px;
  background: #007bff;
  border: none;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;

  &:hover {
    background: #0066da;
  }
`;
const SmallButton = styled.button`
  background: #007bff;
  padding: 3px 6px;
  border-radius: 5px;
  border: none;
  color: #fff;
  font-size: 5px;
  font-weight: 450;
  cursor: pointer;
  margin-top:5px;

  &:hover {
    background: #0066da;
  }
`;

const Attendance: React.FC = () => {
  const navigate = useNavigate();
  const [showMore, setShowMore] = React.useState(false);

  const moreCourses = [
    {
      id: 4,
      title: "Full Stack Development (MERN)",
      image: imgJava,
      rating: "⭐ 4.5 (1200)",
    },
    {
      id: 5,
      title: "Advanced Python & Django",
      image: imgPython,
      rating: "⭐ 4.3 (1500)",
    },
    {
      id: 6,
      title: "Cybersecurity Advanced",
      image: imgCyber,
      rating: "⭐ 4.6 (900)",
    },
  ];

  return (
    <Container>
      <Header>
        <h2>Attendance</h2>
        <SmallButton onClick={() => navigate("/attendance/rolled")}>
          View Attendance Rolled
        </SmallButton>

        <p>
          Vel ridiculus porta eget tristique sit donec. Massa dui vestibulum sed
          tincidunt consectetur vulputate
        </p>

        <HeroImage src={attendanceHero} alt="Attendance Banner" />
      </Header>

      <CoursesHeader>
        <h3>Not joined to any courses?</h3>
        <button onClick={() => setShowMore(!showMore)}>
          {showMore ? "Show Less" : "Explore more"}
        </button>
      </CoursesHeader>

      <CourseList>
        <CourseCard>
          <img src={imgCyber} alt="Cybersecurity" />
          <Badge>OFFLINE</Badge>
          <h4>Cybersecurity and Security Testing</h4>
          <p>⭐ 4.0 (2000)</p>
          <EnrollButton>Enroll Now</EnrollButton>
        </CourseCard>

        <CourseCard>
          <img src={imgJava} alt="Java Full Stack" />
          <Badge>OFFLINE</Badge>
          <h4>Professional Starter Development: Java Full Stack</h4>
          <p>⭐ 4.0 (2000)</p>
          <EnrollButton>Enroll Now</EnrollButton>
        </CourseCard>

        <CourseCard>
          <img src={imgPython} alt="Python Development" />
          <Badge>OFFLINE</Badge>
          <h4>Professional Development with Python</h4>
          <p>⭐ 4.0 (2000)</p>
          <EnrollButton>Enroll Now</EnrollButton>
        </CourseCard>

        {showMore &&
          moreCourses.map((course) => (
            <CourseCard key={course.id}>
              <img src={course.image} alt={course.title} />
              <Badge>OFFLINE</Badge>
              <h4>{course.title}</h4>
              <p>{course.rating}</p>
              <EnrollButton>Enroll Now</EnrollButton>
            </CourseCard>
          ))}
      </CourseList>
    </Container>
  );
};

export default Attendance;
