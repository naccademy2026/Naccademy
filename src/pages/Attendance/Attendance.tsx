import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

import attendanceHero from "../../assets/images/image_attendance.svg";
import imgCyber from "../../assets/images/image_cs.svg";
import imgJava from "../../assets/images/image_pj.svg";
import imgPython from "../../assets/images/image_pp.svg";


const PageWrapper = styled.div`
  padding: 20px 40px;
  background: #f3f4f6;
`;
const SectionCard = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 25px 30px;
  box-shadow: 0px 2px 6px rgba(0,0,0,0.08);
  margin-bottom: 25px;
`;
const Title = styled.h2`
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 15px;
`;
const Desc = styled.p`
  font-size: 14px;
  color: #555;
  margin-bottom: 20px;
  max-width: 600px;
  line-height: 20px;
`;
const HeroImageWrapper = styled.div`
  display: flex;
  justify-content: center;
`;

const HeroImage = styled.img`
  width: 350px;
  height: auto;
  margin-top: 10px;
`;
const CoursesHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;

  h3 {
    font-size: 18px;
    font-weight: 700;
  }

  button {
    background: none;
    border: none;
    color: #007bff;
    font-size: 14px;
    cursor: pointer;

    &:hover {
      text-decoration: underline;
    }
  }
`;
const CourseList = styled.div`
  display: flex;
  gap: 25px;
  flex-wrap: wrap;
`;
const CourseCard = styled.div`
  width: 260px;
  background: #ffffff;
  border-radius: 12px;
  padding: 10px;
  border: 1px solid #eee;
  box-shadow: 0px 1px 4px rgba(0,0,0,0.1);

  img {
    width: 100%;
    height: 140px;
    border-radius: 10px;
    object-fit: cover;
  }

  h4 {
    font-size: 15px;
    font-weight: 600;
    margin-top: 12px;
    line-height: 20px;
  }
`;
const Badge = styled.span`
  display: inline-block;
  background: #dfffe0;
  color: #0f8a0c;
  padding: 4px 12px;
  font-size: 12px;
  border-radius: 6px;
  margin-top: 10px;
  font-weight: 600;
`;
const EnrollButton = styled.button`
  width: 100%;
  padding: 10px 0;
  margin-top: 14px;
  background: #031D4F;
  border: none;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;

  &:hover {
    background: #021537;
  }
`;

const Attendance: React.FC = () => {
  const navigate = useNavigate();

  return (
    <PageWrapper>
      <SectionCard>
        <Title>Attendance</Title>
        <Desc>
          Vel ridiculus porta eget tristique sit donec. Massa dui vestibulum sed tincidunt consectetur vulputate.
        </Desc>

        <HeroImageWrapper>
          <HeroImage src={attendanceHero} alt="Attendance Illustration" />
        </HeroImageWrapper>
      </SectionCard>
      <SectionCard>
        <CoursesHeader>
          <h3>Not joined to any courses?</h3>
          <button onClick={() => navigate("/explore")}>
            Explore more
          </button>
        </CoursesHeader>

        <CourseList>
          <CourseCard>
            <img src={imgCyber} alt="Cyber Security" />
            <Badge>OFFLINE</Badge>
            <h4>Cybersecurity and Security Testing</h4>
            <EnrollButton>Enroll Now</EnrollButton>
          </CourseCard>
          <CourseCard>
            <img src={imgJava} alt="Java" />
            <Badge>OFFLINE</Badge>
            <h4>Professional Starter Development: Java Full Stack</h4>
            <EnrollButton>Enroll Now</EnrollButton>
          </CourseCard>
          <CourseCard>
            <img src={imgPython} alt="Python" />
            <Badge>OFFLINE</Badge>
            <h4>Professional Development with Python</h4>
            <EnrollButton>Enroll Now</EnrollButton>
          </CourseCard>

        </CourseList>
      </SectionCard>

    </PageWrapper>
  );
};

export default Attendance;
