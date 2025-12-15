import React, { useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

import imgTest from "../../assets/images/image_test.svg";
import imgDiploma from "../../assets/images/image_diploma.svg";
import imgJavaFullStack from "../../assets/images/image_javafullstack.svg";
import imgJavaFull from "../../assets/images/image_javafull.svg";
const PageWrapper = styled.div`
  padding: 20px 0;
  display: flex;
  justify-content: center;
  background: #f6f6f6;
`;

const ContentWrapper = styled.div`
  width: 920px;
`;
const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
`;

const Title = styled.h2`
  font-size: 20px;
  font-weight: 700;
  margin: 0;
`;

const FilterWrapper = styled.div`
  position: relative;
`;

const FilterButton = styled.button`
  background: #f4f4f4;
  border: 1px solid #ddd;
  padding: 6px 16px;
  border-radius: 8px;
  font-size: 13px;
  cursor: pointer;
`;

const FilterDropdown = styled.div`
  position: absolute;
  right: 0;
  top: 36px;
  background: #ffffff;
  border: 1px solid #ddd;
  border-radius: 8px;
  width: 120px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.15);
  z-index: 10;
`;

const FilterOption = styled.div`
  padding: 8px 12px;
  font-size: 13px;
  cursor: pointer;

  &:hover {
    background: #f1f1f1;
  }
`;

const SectionTitle = styled.div`
  font-size: 12px;
  color: #777;
  font-weight: 600;
  margin: 10px 0;
`;
const CourseCard = styled.div`
  background: #ffffff;
  border: 1px solid #eaeaea;
  border-radius: 12px;
  padding: 12px 16px;
  margin-bottom: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
`;

const LeftSide = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;

  img {
    width: 56px;
    height: 56px;
    border-radius: 8px;
    object-fit: cover;
  }
`;

const CourseName = styled.p`
  font-size: 14px;
  margin: 0;
  font-weight: 600;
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
  transition: 0.25s ease;
  font-size: 14px;
`;

const Dropdown = styled.div<{ open: boolean }>`
  max-height: ${(p) => (p.open ? "160px" : "0")};
  overflow: hidden;
  transition: max-height 0.3s ease;
  background: #fafafa;
  border-radius: 0 0 12px 12px;
  padding: ${(p) => (p.open ? "10px 16px" : "0 16px")};
  font-size: 13px;
  color: #555;
`;

const AttendanceRolled: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<string | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterValue, setFilterValue] = useState("All");

  const navigate = useNavigate();

  const toggleDropdown = (id: string) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  const present = [
    { id: "test", img: imgTest, title: "Professional Starter: Software Testing (Java)", percent: "89%" },
    { id: "diploma", img: imgDiploma, title: "Diploma in Software Testing", percent: "89%" },
    { id: "javafs", img: imgJavaFullStack, title: "Professional Starter Development: Java Full Stack", percent: "89%" },
  ];

  const previous = [
    { id: "javafs-old", img: imgJavaFull, title: "Professional Starter Development: Java Full Stack", percent: "89%" },
  ];

  return (
    <PageWrapper>
      <ContentWrapper>
        <HeaderRow>
          <Title>Attendance</Title>

          <FilterWrapper>
            <FilterButton onClick={() => setFilterOpen(!filterOpen)}>
              {filterValue} ⌄
            </FilterButton>

            {filterOpen && (
              <FilterDropdown>
                <FilterOption onClick={() => { setFilterValue("All"); setFilterOpen(false); }}>All</FilterOption>
                <FilterOption onClick={() => { setFilterValue("Present"); setFilterOpen(false); }}>Present</FilterOption>
                <FilterOption onClick={() => { setFilterValue("Previous"); setFilterOpen(false); }}>Previous</FilterOption>
              </FilterDropdown>
            )}
          </FilterWrapper>
        </HeaderRow>
        {(filterValue === "All" || filterValue === "Present") && (
          <>
            <SectionTitle>Present</SectionTitle>

            {present.map((c) => (
              <div key={c.id}>
                <CourseCard onClick={() => navigate(`/attendance/rolled/details/${c.id}`)}>
                  <LeftSide>
                    <img src={c.img} alt={c.title} />
                    <CourseName>{c.title}</CourseName>
                  </LeftSide>

                  <RightSide onClick={(e) => { e.stopPropagation(); toggleDropdown(c.id); }}>
                    <Percent>{c.percent}</Percent>
                    <Arrow open={openIndex === c.id}>⌄</Arrow>
                  </RightSide>
                </CourseCard>

                <Dropdown open={openIndex === c.id}>
                  <p>Total Classes: 30</p>
                  <p>Attended: 27</p>
                  <p>Percentage: {c.percent}</p>
                </Dropdown>
              </div>
            ))}
          </>
        )}
        {(filterValue === "All" || filterValue === "Previous") && (
          <>
            <SectionTitle>Previous</SectionTitle>

            {previous.map((c) => (
              <div key={c.id}>
                <CourseCard onClick={() => navigate(`/attendance/rolled/details/${c.id}`)}>
                  <LeftSide>
                    <img src={c.img} alt={c.title} />
                    <CourseName>{c.title}</CourseName>
                  </LeftSide>

                  <RightSide onClick={(e) => { e.stopPropagation(); toggleDropdown(c.id); }}>
                    <Percent>{c.percent}</Percent>
                    <Arrow open={openIndex === c.id}>⌄</Arrow>
                  </RightSide>
                </CourseCard>

                <Dropdown open={openIndex === c.id}>
                  <p>Total Classes: 45</p>
                  <p>Attended: 40</p>
                  <p>Percentage: {c.percent}</p>
                </Dropdown>
              </div>
            ))}
          </>
        )}

      </ContentWrapper>
    </PageWrapper>
  );
};

export default AttendanceRolled;
