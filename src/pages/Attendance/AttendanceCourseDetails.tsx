import React, { useState } from "react";
import styled from "styled-components";
import { useParams } from "react-router-dom";

import imgTest from "../../assets/images/image_test.svg";
import imgDiploma from "../../assets/images/image_diploma.svg";
import imgJavaFullStack from "../../assets/images/image_javafullstack.svg";
import imgJavaFull from "../../assets/images/image_javafull.svg";

const PageWrapper = styled.div`
  padding: 20px 0;
  display: flex;
  justify-content: center;
`;

const ContentWrapper = styled.div`
  width: 900px;
`;

const Title = styled.h2`
  font-size: 22px;
  font-weight: 700;
  margin: 0 0 20px 0;
`;

const CourseCard = styled.div`
  background: #fff;
  border: 1px solid #eaeaea;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 15px;
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const LeftSide = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;

  img {
    width: 70px;
    height: 55px;
    border-radius: 10px;
    object-fit: cover;
  }

  h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
  }
`;

const RightSide = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

const Percent = styled.span`
  font-size: 14px;
  font-weight: 600;
`;

const Arrow = styled.span<{ open: boolean }>`
  display: inline-block;
  transform: rotate(${p => (p.open ? "180deg" : "0deg")});
  transition: 0.3s ease;
  font-size: 16px;
  cursor: pointer;
`;

const TopicsWrapper = styled.div`
  margin-top: 12px;
`;

const TopicRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 10px 4px;
  cursor: pointer;
  align-items: center;
`;

const TopicLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  p {
    margin: 0;
    font-size: 14px;
  }
`;

const TopicArrow = styled.span<{ open: boolean }>`
  display: inline-block;
  transform: rotate(${p => (p.open ? "180deg" : "0deg")});
  transition: 0.2s ease;
  font-size: 14px;
`;

const SubDetail = styled.div`
  font-size: 13px;
  color: #444;
  margin-left: 25px;
  margin-top: -6px;
  margin-bottom: 6px;
`;

type CourseItem = {
  img: string;
  title: string;
  percent: string;
  topics: string[];
};

const AttendanceCourseDetails: React.FC = () => {
  const { id } = useParams();

  const courseData: Record<string, CourseItem> = {
    test: {
      img: imgTest,
      title: "Professional Starter: Software Testing (Java)",
      percent: "89%",
      topics: [
        "Manual Testing",
        "Java",
        "Selenium",
        "Frameworks + CI/CD",
        "SQL",
        "API Testing",
        "Mobile Testing",
        "AI Testing",
      ],
    },
    diploma: {
      img: imgDiploma,
      title: "Diploma in Software Testing",
      percent: "89%",
      topics: ["Manual Testing", "Automation Basics", "Selenium", "JMeter"],
    },
    javafs: {
      img: imgJavaFullStack,
      title: "Professional Starter Development: Java Full Stack",
      percent: "89%",
      topics: ["Core Java", "Spring Boot", "Microservices", "SQL", "React"],
    },
    "javafs-old": {
      img: imgJavaFull,
      title: "Professional Starter Development: Java Full Stack (Previous)",
      percent: "89%",
      topics: ["Old Curriculum Overview"],
    },
  };
  const selected = courseData[id ?? "test"];
  const [openTopic, setOpenTopic] = useState<string | null>(null);
  return (
    <PageWrapper>
      <ContentWrapper>
        <Title>Attendance</Title>
        <CourseCard>
          <HeaderRow>
            <LeftSide>
              <img src={selected.img} alt={selected.title} />
              <h3>{selected.title}</h3>
            </LeftSide>

            <RightSide>
              <Percent>{selected.percent}</Percent>
              <Arrow open={true}>⌄</Arrow>
            </RightSide>
          </HeaderRow>
          <TopicsWrapper>
            {selected.topics.map((topic, index) => (
              <div key={index}>
                <TopicRow onClick={() => setOpenTopic(openTopic === topic ? null : topic)}>
                  <TopicLeft>
                    <TopicArrow open={openTopic === topic}>⌄</TopicArrow>
                    <p>{topic}</p>
                  </TopicLeft>

                  <Percent>89%</Percent>
                </TopicRow>
                {openTopic === topic && (
                  <SubDetail>
                    43 &nbsp; <b>of</b> &nbsp; 45
                  </SubDetail>
                )}
              </div>
            ))}
          </TopicsWrapper>
        </CourseCard>
      </ContentWrapper>
    </PageWrapper>
  );
};

export default AttendanceCourseDetails;
