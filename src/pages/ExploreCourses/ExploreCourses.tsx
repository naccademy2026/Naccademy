import React from "react";
import styled from "styled-components";

import imgCyber from "../../assets/images/image_cs.svg";
import imgJava from "../../assets/images/image_pj.svg";
import imgPython from "../../assets/images/image_pp.svg";

const PageContainer = styled.div`
  padding: 20px 40px;
  background: #ffffff;
`;

const Title = styled.h2`
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 10px;
`;

const SubText = styled.p`
  font-size: 14px;
  color: #555;
  margin-bottom: 25px;
`;

const CourseGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 25px;
`;

const CourseCard = styled.div`
  background: #fff;
  padding: 18px;
  border-radius: 15px;
  border: 1px solid #eee;
  box-shadow: 0px 2px 6px rgba(0, 0, 0, 0.06);
  transition: 0.2s;
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
  }

  img {
    width: 100%;
    height: 145px;
    object-fit: cover;
    border-radius: 12px;
  }

  h4 {
    margin-top: 12px;
    font-size: 16px;
    font-weight: 600;
    color: #000;
  }

  p {
    margin-top: 5px;
    font-size: 14px;
    color: #444;
  }
`;

const EnrollButton = styled.button`
  width: 100%;
  margin-top: 12px;
  padding: 10px 0;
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

const ExploreCourses: React.FC = () => {
  const courses = [
    {
      id: 1,
      title: "Cybersecurity and Security Testing",
      image: imgCyber,
      rating: "⭐ 4.0 (2000)",
    },
    {
      id: 2,
      title: "Professional Starter Development: Java Full Stack",
      image: imgJava,
      rating: "⭐ 4.0 (2000)",
    },
    {
      id: 3,
      title: "Professional Development with Python",
      image: imgPython,
      rating: "⭐ 4.0 (2000)",
    },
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
    }
  ];

  return (
    <PageContainer>
      <Title>Explore Courses</Title>
      <SubText>Choose a course and start learning today!</SubText>

      <CourseGrid>
        {courses.map((course) => (
          <CourseCard key={course.id}>
            <img src={course.image} alt={course.title} />
            <h4>{course.title}</h4>
            <p>{course.rating}</p>
            <EnrollButton>Enroll Now</EnrollButton>
          </CourseCard>
        ))}
      </CourseGrid>
    </PageContainer>
  );
};

export default ExploreCourses;
