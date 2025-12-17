import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import attendanceHero from "../../assets/images/image_attendance.svg";
import imgCyber from "../../assets/images/image_cyber_security.svg";
import imgJava from "../../assets/images/image_java_fullstack.svg";
import imgPython from "../../assets/images/image_python_django.svg";
import imgAnalytics from "../../assets/images/image_data analytics.svg";
const Container = styled.div`
  padding: 20px 40px;
  background: #f2f2f2;
  font-family: "Mada", sans-serif;
`;
const TitleCard = styled.div`
  background: #ffffff;
  border-radius: 10px;
  padding: 14px 20px;
  margin-bottom: 12px;

  h2 {
    font-size: 20px;
    font-weight: 700;
  }
`;
const IllustrationCard = styled.div`
  background: #ffffff;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 20px;

  min-height: 380px; /* key for vertical centering */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  p {
    font-size: 13px;
    color: #666;
    max-width: 700px;
    text-align: center;
    margin-bottom: 16px;
  }
`;

const HeroImage = styled.img`
  width: 360px;
  max-width: 100%;
`;
const CoursesCard = styled.div`
  background: #ffffff;
  border-radius: 10px;
  padding: 20px;
`;
const CoursesHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;

  h3 {
    font-size: 14px;
    font-weight: 600;
  }

  button {
    font-size: 12px;
    color: #1a73e8;
    background: none;
    border: none;
    cursor: pointer;
  }
`;
const CourseList = styled.div`
  display: flex;
  gap: 16px;
  margin-top: 16px;
  flex-wrap: wrap;
`;
const CourseCard = styled.div`
  width: 230px;
  border-radius: 14px;
  border: 1px solid #eee;
  padding: 12px;
  background: #ffffff;

  img {
    width: 100%;
    height: 125px;
    border-radius: 12px;
    object-fit: cover;
  }

  h4 {
    font-size: 13px;
    margin-top: 8px;
    font-weight: 600;
  }

  p {
    font-size: 12px;
    color: #555;
    margin-top: 4px;
  }
`;

const Badge = styled.span<{ type: "ONLINE" | "OFFLINE" }>`
  display: inline-block;
  margin-top: 8px;
  font-size: 11px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 6px;
  background: ${({ type }) =>
    type === "ONLINE" ? "#E8F1FF" : "#E9F9EF"};
  color: ${({ type }) =>
    type === "ONLINE" ? "#2563EB" : "#0F8A3B"};
`;
const EnrollButton = styled.button`
  width: 100%;
  margin-top: 10px;
  padding: 7px 0;
  border-radius: 18px;
  background: #0b2c5d;
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
  border: none;
  cursor: pointer;

  &:hover {
    background: #081f42;
  }
`;

const Attendance: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Container>
      <TitleCard>
        <h2>Attendance</h2>
      </TitleCard>
      <IllustrationCard>
        <p>
          Vel ridiculus porta eget tristique sit donec. Massa dui vestibulum sed
          tincidunt consectetur vulputate
        </p>
        <HeroImage src={attendanceHero} alt="Attendance Illustration" />
      </IllustrationCard>
      <CoursesCard>
        <CoursesHeader>
          <h3>Not joined to any courses?</h3>
          <button onClick={() => navigate("/explore")}>
            Explore more
          </button>
        </CoursesHeader>

        <CourseList>
          <CourseCard>
            <img src={imgCyber} alt="Cybersecurity" />
            <Badge type="OFFLINE">OFFLINE</Badge>
            <h4>Cybersecurity and Security Testing</h4>
            <p>⭐ 4.0 (2000)</p>
            <EnrollButton>Enroll now</EnrollButton>
          </CourseCard>

          <CourseCard>
            <img src={imgJava} alt="Java Full Stack" />
            <Badge type="OFFLINE">OFFLINE</Badge>
            <h4>Professional Starter Development: Java Full Stack</h4>
            <p>⭐ 4.0 (2000)</p>
            <EnrollButton>Enroll now</EnrollButton>
          </CourseCard>

          <CourseCard>
            <img src={imgPython} alt="Python Django" />
            <Badge type="OFFLINE">OFFLINE</Badge>
            <h4>Professional Starter Development: Django with Python</h4>
            <p>⭐ 4.0 (2000)</p>
            <EnrollButton>Enroll now</EnrollButton>
          </CourseCard>

          <CourseCard>
            <img src={imgAnalytics} alt="Data Analytics" />
            <Badge type="ONLINE">ONLINE</Badge>
            <h4>Professional Advanced: Data Analytics</h4>
            <p>⭐ 4.0 (2000)</p>
            <EnrollButton>Enroll now</EnrollButton>
          </CourseCard>
        </CourseList>
      </CoursesCard>
    </Container>
  );
};

export default Attendance;
