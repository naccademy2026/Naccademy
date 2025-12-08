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
`;

const ContentWrapper = styled.div`
  width: 900px;
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
`;

const Title = styled.h2`
  font-size: 22px;
  font-weight: 700;
  margin: 0;
`;

const FilterWrapper = styled.div`
  position: relative;
`;

const FilterButton = styled.button`
  background: #f4f4f4;
  border: 1px solid #ccc;
  padding: 6px 18px;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
`;

const FilterDropdown = styled.div`
  position: absolute;
  right: 0;
  top: 38px;
  background: #ffffff;
  border: 1px solid #ddd;
  border-radius: 8px;
  width: 120px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.15);
  z-index: 10;
`;

const FilterOption = styled.div`
  padding: 8px 12px;
  cursor: pointer;
  
  &:hover {
    background: #f0f0f0;
  }
`;

const SectionTitle = styled.div`
  font-size: 13px;
  color: #555;
  font-weight: 600;
  margin: 8px 0;
`;

const CourseCard = styled.div`
  background: #fff;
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
  gap: 12px;

  img {
    width: 60px;
    border-radius: 8px;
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
  transition: 0.3s ease;
  font-size: 14px;
`;

const Dropdown = styled.div<{ open: boolean }>`
  max-height: ${(p) => (p.open ? "200px" : "0")};
  overflow: hidden;
  transition: max-height 0.3s ease;
  background: #fafafa;
  border-top: 1px solid #eee;
  padding: ${(p) => (p.open ? "10px 16px" : "0 16px")};
  font-size: 13px;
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

        {/* HEADER */}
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

        {/* PRESENT */}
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

        {/* PREVIOUS */}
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
