import React, { useState } from "react";
import {  X, Plus, User, Upload } from "lucide-react";
import {
  countries,
  getStatesByCountry,
  getCitiesByCountryAndState,
} from  "./DynamicData";

/**
 * MultiStepForm.tsx
 * Single-component multi-step form combining:
 * Personal -> Education -> Experience -> Projects -> Skills & Links -> Certification
 *
 * NOTE: This is a functional, self-contained TSX component. Adjust types or break into smaller components later if desired.
 */

type ExperienceItem = {
  companyName?: string;
  jobTitle?: string;
  employmentType?: string;
  location?: string;
  workMode?: string;
  startDate?: string;
  endDate?: string;
  currentlyWorking?: boolean;
  description?: string;
};

type ProjectItem = {
  id: number;
  projectTitle: string;
  projectType: string;
  startDate: string;
  endDate: string;
  currentlyWorking: boolean;
  description: string;
  rolesResponsibilities: string;
};

type CertificateItem = {
  title: string;
  startDate: string;
  endDate: string;
  domain: string;
  providedBy: string;
  description: string;
  image?: File | null;
};

const steps = [
  "Personal",
  "Education",
  "Experience",
  "Projects",
  "Skills & Links",
  "Certification",
];

const Personal_Details: React.FC = () => { 
  const [step, setStep] = useState<number>(0);


    // const navigate =  useNavigate();

    //  const handleEnrollment = ()=>{
    //   navigate("/enroled_placement")
    //  }
  /* -------------------------------
     Personal state
     ------------------------------- */
  const [personal, setPersonal] = useState({
    firstName: "" ,
    middleName: "",
    lastName: "",
    email: "",
    mobile: "",
    languages: ["Kannada", "Hindi", "English","Tamil"],
    languageInput: "",
    address: "",
    country: "India",
    state: "Karnataka",
    city: "Bengaluru",
    avatar: null as File | null,
    avatarPreview: "" as string,
  });

  /* -------------------------------
     Education state
     ------------------------------- */
  const [education, setEducation] = useState({
    sslc: {
      institutionName: "",
      boardType: "",
      yearOfPassing: "",
      resultFormat: "",
      result: "",
    },
    pu: {
      institutionName: "",
      boardType: "",
      subjectStream: "",
      yearOfPassing: "",
      resultFormat: "",
      result: "",
    },
    higher: [
      {
        degree: "",
        fieldOfStudy: "",
        institutionName: "",
        yearOfPassing: "",
        resultFormat: "",
        result: "",
      },
    ],
  });

  /* -------------------------------
     Experience state (single item; can be expanded)
     ------------------------------- */
  const [experiences, setExperiences] = useState<ExperienceItem[]>([
    {
      companyName: "",
      jobTitle: "",
      employmentType: "",
      location: "",
      workMode: "",
      startDate: "",
      endDate: "",
      currentlyWorking: false,
      description: "",
    },
  ]);

  /* -------------------------------
     Projects state
     ------------------------------- */
  const [projects, setProjects] = useState<ProjectItem[]>([
    {
      id: Date.now(),
      projectTitle: "",
      projectType: "",
      startDate: "",
      endDate: "",
      currentlyWorking: false,
      description: "",
      rolesResponsibilities: "",
    },
  ]);
  //const [currentProjectIndex, setCurrentProjectIndex] = useState(0);

  /* -------------------------------
     Skills & Links state
     ------------------------------- */
  const [hardSkillInput, setHardSkillInput] = useState("");
  const [softSkillInput, setSoftSkillInput] = useState("");
  const [hardSkills, setHardSkills] = useState<string[]>([
    "Excel",
    "Figma",
    "Adobe XD",
  ]);
  const [softSkills, setSoftSkills] = useState<string[]>([
    "Communication",
    "Presentation",
    "Public Speaking",
  ]);

  const [links, setLinks] = useState({
    linkedIn: "",
    github: "",
    portfolio: "",
    portfolioDescription: "",
  });

  /* -------------------------------
     Certificates state
     ------------------------------- */
  const [certificates, setCertificates] = useState<CertificateItem[]>([
    {
      title: "",
      startDate: "",
      endDate: "",
      domain: "",
      providedBy: "",
      description: "",
      image: null,
    },
  ]);

  // Dynamic states and cities from DynamicData
  const [availableStates, setAvailableStates] = useState<string[]>(getStatesByCountry("India"));
  const [availableCities, setAvailableCities] = useState<string[]>(getCitiesByCountryAndState("India", "Karnataka"));

  const resultFormatOptions = ["Percentage", "CGPA", "GPA", "Grade", "Other"];
  const boardTypeOptions = [
    "CBSE",
    "ICSE",
    "State Board",
    "IB",
    "Cambridge (IGCSE)",
    "Other",
  ];
  const puStreamOptions = ["Science", "Commerce", "Arts", "Vocational", "Other"];
  const degreeOptions = [
    "B.E / B.Tech",
    "B.Sc",
    "B.Com",
    "B.A",
    "M.E / M.Tech",
    "M.Sc",
    "MBA",
    "Diploma",
    "Other",
  ];
  const fieldOfStudyOptions = [
    "Computer Science",
    "Information Technology",
    "Electronics",
    "Mechanical",
    "Civil",
    "Electrical",
    "Commerce",
    "Arts",
    "Management",
    "Other",
  ];
  const employmentTypeOptions = [
    "Full-time",
    "Part-time",
    "Internship",
    "Contract",
    "Freelance",
    "Temporary",
    "Volunteer",
    "Apprenticeship",
    "Other",
  ];
  const workModeOptions = [
    "On-site",
    "Remote",
    "Hybrid",
    "Field",
    "Shift-based",
    "Other",
  ];
  const experienceLocationOptions = [...availableCities, "Remote", "Multiple Locations", "Other"];


  /* -------------------------------
     Navigation helpers
     ------------------------------- */
  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const prev = () => setStep((s) => Math.max(s - 1, 0));
  //const goto = (index: number) => setStep(index);

  /* -------------------------------
     Personal handlers
     ------------------------------- */
  const updatePersonal = (field: string, value: any) => {
    // When country changes, update states and cities
    if (field === "country") {
      const newStates = getStatesByCountry(value);
      const newCities = getCitiesByCountryAndState(value, newStates[0]);
      
      setAvailableStates(newStates);
      setAvailableCities(newCities);
      
      setPersonal((p) => ({
        ...p,
        country: value,
        state: newStates[0] || "",
        city: newCities[0] || "",
      }));
    }
    // When state changes, update cities
    else if (field === "state") {
      const newCities = getCitiesByCountryAndState(personal.country as "India" | "United States" | "United Kingdom" | "Canada" | "Australia" | "Germany" | "France" | "Japan" | "China" | "Singapore" | "UAE" | "Brazil" | "South Africa", value);
      setAvailableCities(newCities);
      
      setPersonal((p) => ({
        ...p,
        state: value,
        city: newCities[0] || "",
      }));
    }
    // For all other fields
    else {
      setPersonal((p) => ({ ...p, [field]: value }));
    }
  };

  const addLanguage = () => {
    const v = personal.languageInput.trim();
    if (v && !personal.languages.includes(v)) {
      setPersonal((p) => ({
        ...p,
        languages: [...p.languages, v],
        languageInput: "",
      }));
    }
  };

  const removeLanguage = (lang: string) =>
    setPersonal((p) => ({
      ...p,
      languages: p.languages.filter((l) => l !== lang),
    }));

  /* -------------------------------
     Experience handlers (simple single-entry add/remove)
     ------------------------------- */
  const addExperience = () =>
    setExperiences((ex) => [
      ...ex,
      {
        companyName: "",
        jobTitle: "",
        employmentType: "",
        location: "",
        workMode: "",
        startDate: "",
        endDate: "",
        currentlyWorking: false,
        description: "",
      },
    ]);

  const updateExperience = (index: number, field: keyof ExperienceItem, val: any) =>
    setExperiences((ex) => ex.map((e, i) => (i === index ? { ...e, [field]: val } : e)));

  const removeExperience = (index: number) =>
    setExperiences((ex) => ex.filter((_, i) => i !== index));

  /* -------------------------------
     Projects handlers
     ------------------------------- */
const addProject = () => {
  setProjects((prev) => [
    ...prev,
    {
      id: Date.now(),
      projectTitle: "",
      projectType: "",
      startDate: "",
      endDate: "",
      currentlyWorking: false,
      description: "",
      rolesResponsibilities: "",
    },
  ]);
};

  const removeProject = (idx: number) => {
    setProjects((p) => p.filter((_, i) => i !== idx));
  };

  const updateProjectField = (idx: number, field: keyof ProjectItem, value: any) =>
    setProjects((p) => p.map((proj, i) => (i === idx ? { ...proj, [field]: value } : proj)));

  /* -------------------------------
     Skills handlers
     ------------------------------- */
  const onHardKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && hardSkillInput.trim()) {
      setHardSkills((s) => [...s, hardSkillInput.trim()]);
      setHardSkillInput("");
    }
  };

  const onSoftKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && softSkillInput.trim()) {
      setSoftSkills((s) => [...s, softSkillInput.trim()]);
      setSoftSkillInput("");
    }
  };

  const removeHard = (skill: string) => setHardSkills((s) => s.filter((x) => x !== skill));
  const removeSoft = (skill: string) => setSoftSkills((s) => s.filter((x) => x !== skill));

  /* -------------------------------
     Links handlers
     ------------------------------- */
  const updateLinks = (field: string, value: string) =>
    setLinks((l) => ({ ...l, [field]: value }));

  /* -------------------------------
     Certificates handlers
     ------------------------------- */
  const addCertificate = () =>
    setCertificates((c) => [
      ...c,
      {
        title: "",
        startDate: "",
        endDate: "",
        domain: "",
        providedBy: "",
        description: "",
        image: null,
      },
    ]);

  const updateCertificateField = (index: number, field: keyof CertificateItem, value: any) =>
    setCertificates((c) => c.map((item, i) => (i === index ? { ...item, [field]: value } : item)));

  const removeCertificate = (index: number) =>
    setCertificates((c) => (c.length > 1 ? c.filter((_, i) => i !== index) : c));

  /* -------------------------------
     Submit handler (demo)
     ------------------------------- */
  const handleSubmit = () => {
    // For now, just log everything. Replace with API call or validation.
    const payload = {
      personal,
      education,
      experiences,
      projects,
      hardSkills,
      softSkills,
      links,
      certificates,
    };
    console.log("Submitting profile:", payload);
    alert("Profile data logged to console. Implement save/submit as needed.");
  };

  /* -------------------------------
     Render helpers
     ------------------------------- */
const StepIndicator = () => {
  return (
    <div className="w-full relative flex items-center justify-between mt-10 mb-8">

      {/* Background line */}
      <div className="absolute top-[30px] left-14 right-0 h-[3px] bg-gray-300"></div>

      {/* Progress line */}
      <div
        className="absolute top-[30px] left-14  h-[3px] bg-blue-800 transition-all duration-300"
        style={{ width: `${(step / (steps.length - 1)) * 84}%` }}
      ></div>

      {/* Steps with labels + dots */}
      {steps.map((label, idx) => (
        <div
          key={idx}
          className="flex flex-col items-center flex-1 relative z-10"
        >
          {/* Label */}
          <span
            className={`text-xs font-medium mb-2 whitespace-nowrap ${
              idx === step ? "text-blue-700" : "text-gray-500"
            }`}
          >
            {label}
          </span>

          {/* Dot */}
          <div
            className={`w-3 h-3 rounded-full border-2 ${
              idx <= step
                ? "bg-blue-900 border-blue-900"
                : "bg-white border-gray-300"
            }`}
          ></div>
        </div>
      ))}
    </div>
  );
};

  /* -------------------------------
     Each step UI (kept close to original markup)
     ------------------------------- */
  return (
    <div className="flex justify-center items-start bg-gray-50 min-h-screen p-6">
  <div className="w-[805px] bg-white p-5">
    <div className="w-full pt-5 px-6 pb-5 gap-10 rounded-lg border border-gray-200 bg-white">

        <StepIndicator />

        {/* ---------- STEP: PERSONAL ---------- */}
        {step === 0 && (
          <div className="space-y-5">
            <div className="p-6 bg-white shadow rounded-xl w-full">
              <h2 className="text-lg font-semibold mb-4 text-left">Personal Info</h2>

              {/* Avatar + Names */}
{/* Avatar + All Inputs */}
<div className="flex items-start gap-6 mb-6">

  {/* Avatar uploader (UNCHANGED) */}
  <div className="relative">
<label
  className="
    relative
    w-[120px]
    h-[120px]
    rounded-[100px]
    bg-gray-100
    flex
    items-center
    justify-center
    cursor-pointer">
  {/* Center User Icon */}
  <User className="w-12 h-12 text-gray-600" />

  {/* Upload Icon */}
  <div
    className="
      absolute
      bottom-0
      right-0
      w-[32px]
      h-[32px]
      rounded-full
      bg-[#FFFFFF]
      flex
      items-center
      justify-center
      opacity-100
      px-[10px]
    "
  >
    <Upload className="w-13.9px h-13.9px text-[#1D1B20]" />
  </div>

  {/* Hidden File Input */}
  <input type="file" className="hidden" />
</label>
  </div>

  {/* Right side fields */}
  <div className="flex-1">

    {/* Names */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
      <div className="flex flex-col text-left">
        <span className="text-sm text-gray-600 mb-1">First Name *</span>
        <input
          value={personal.firstName}
          onChange={(e) => updatePersonal("firstName", e.target.value)}
          className="border border-gray-300 p-2 rounded w-full"
        />
      </div>

      <div className="flex flex-col text-left">
        <span className="text-sm text-gray-600 mb-1 ">MiddleName</span>
        <input
          value={personal.middleName}
          onChange={(e) => updatePersonal("middleName", e.target.value)}
          className="border border-gray-300 p-2 rounded w-full"
        />
      </div>

      <div className="flex flex-col text-left">
        <span className="text-sm text-gray-600 mb-1">Last Name *</span>
        <input
          value={personal.lastName}
          onChange={(e) => updatePersonal("lastName", e.target.value)}
          className="border border-gray-300 p-2 rounded w-full"
        />
      </div>
    </div>

    {/* Email + Mobile (THIS IS THE FIX) */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="flex flex-col text-left">
        <span className="text-sm text-gray-600 mb-1">Email *</span>
        <input
          value={personal.email}
          onChange={(e) => updatePersonal("email", e.target.value)}
          type="email"
          className="border border-gray-300 p-2 rounded w-full"
        />
      </div>

      <div className="flex flex-col text-left">
        <span className="text-sm text-gray-600 mb-1">Mobile Number *</span>
        <input
          value={personal.mobile}
          onChange={(e) => updatePersonal("mobile", e.target.value)}
          type="tel"
          className="border border-gray-300 p-2 rounded w-full"
        />
      </div>
    </div>

  </div>
</div>

              {/* Languages */}
              <div className="flex flex-col mb-4 text-left">
                <span className="text-sm text-gray-600 mb-1">Language(s) Known</span>

                <div className="flex gap-2 mb-3">
                  <input
                    value={personal.languageInput}
                    onChange={(e) => updatePersonal("languageInput", e.target.value)}
                    placeholder="Add a language and press Enter"
                    className="border  border-gray-300 p-2 rounded w-full"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addLanguage();
                      }
                    }}
                  />
                </div>

                <div className="flex gap-2 mt-3 flex-wrap">
                  {personal.languages.map((lng) => (
                    <span key={lng} className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-full text-sm flex items-center gap-2">
                      {lng}
                      <button className="ml-1" onClick={() => removeLanguage(lng)}>✕</button>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* LOCATION INFO */}
            <div className="p-6 bg-white shadow rounded-xl w-full">
              <h2 className="text-lg font-semibold mb-4 text-left">Location Details</h2>

              <div className="flex flex-col mb-4 text-left">
                <span className="text-sm text-gray-600 mb-1">Address *</span>
                <input
                  value={personal.address}
                  onChange={(e) => updatePersonal("address", e.target.value)}
                  className="border border-gray-300 p-2 rounded w-full"
                />
              </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="flex flex-col text-left">
            <span className="text-sm text-gray-600 mb-1">Country *</span>
            <select
              value={personal.country}
              onChange={(e) => updatePersonal("country", e.target.value)}
              className="border border-gray-300 p-2 rounded w-full"
            >
              <option value="">-- Select Country --</option>
                {countries.map((c: string) => (
                <option key={c} value={c}>{c}</option>
                ))}
            </select>
          </div>

          <div className="flex flex-col text-left">
            <span className="text-sm text-gray-600 mb-1">State *</span>
            <select
              value={personal.state}
              onChange={(e) => updatePersonal("state", e.target.value)}
              className="border border-gray-300 p-2 rounded w-full"
            >
              <option value="">-- Select State --</option>
              {availableStates.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col mb-6 text-left">
          <span className="text-sm text-gray-600 mb-1">City *</span>
          <select
            value={personal.city}
            onChange={(e) => updatePersonal("city", e.target.value)}
            className="border border-gray-300 p-2 rounded w-full"
          >
            <option value="">-- Select City --</option>
            {availableCities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

              {/* Navigation */}
              <div className="flex justify-end">
<button onClick={next} className="
    text-white 
    rounded-[500px] 
    flex items-center justify-center
    cursor-pointer
    transition-all
    duration-200
    hover:opacity-90
    hover:scale-[1.03]
    hover:shadow-lg"
  style={{
    backgroundColor: "#031D4F",
    width: "114px",
    height: "40px",
    padding: "12px",
    boxShadow: "1px 4px 8px 2px #0000001A"
  }}>Next</button>
  </div>
  </div>
          </div>
        )}

        {/* ---------- STEP: EDUCATION ---------- */}
        {step === 1 && (
          <div>
            <h2 className="text-xl font-semibold mb-6 text-left">Step 2: Education Details</h2>

            <div className="border border-gray-300 rounded-xl p-5 mb-6 shadow-sm bg-white">
              <h3 className="font-semibold mb-4 text-left">SSLC (10th Standard) <span className="text-red-500">*</span></h3>

              <div className="flex flex-col mb-3 text-left">
                <span className="text-sm text-gray-700 mb-1">Institution Name</span>
                <input
                  value={education.sslc.institutionName}
                  onChange={(e) => setEducation((ed) => ({ ...ed, sslc: { ...ed.sslc, institutionName: e.target.value } }))}
                  type="text"
                  className="border border-gray-300 p-2 rounded w-full"
                  placeholder="Enter Institute Name"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                <div className="flex flex-col text-left">
                  <span className="text-sm text-gray-700 mb-1">Board Type</span>
                  <select
                    value={education.sslc.boardType}
                    onChange={(e) => setEducation((ed) => ({ ...ed, sslc: { ...ed.sslc, boardType: e.target.value } }))}
                    className="border border-gray-300 p-2 rounded w-full"
                  >
                    <option value="">Select Board Type</option>
                    {boardTypeOptions.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col text-left">
                  <span className="text-sm text-gray-700 mb-1">Year of Passing</span>
                  <input
                    value={education.sslc.yearOfPassing}
                    onChange={(e) => setEducation((ed) => ({ ...ed, sslc: { ...ed.sslc, yearOfPassing: e.target.value } }))}
                    type="date"
                    className="border border-gray-300 p-2 rounded w-full"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col text-left">
                  <span className="text-sm text-gray-700 mb-1">Result Format</span>
                  <select
                    value={education.sslc.resultFormat}
                    onChange={(e) => setEducation((ed) => ({ ...ed, sslc: { ...ed.sslc, resultFormat: e.target.value } }))}
                    className="border border-gray-300 p-2 rounded w-full"
                  >
                    <option value="">Select Result Format</option>
                    {resultFormatOptions.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col text-left">
                  <span className="text-sm text-gray-700 mb-1">Result</span>
                  <input
                    value={education.sslc.result}
                    onChange={(e) => setEducation((ed) => ({ ...ed, sslc: { ...ed.sslc, result: e.target.value } }))}
                    type="text"
                    placeholder="Enter Result"
                    className="border border-gray-300 p-2 rounded w-full"
                  />
                </div>
              </div>
            </div>

            <div className="border border-gray-300 rounded-xl p-5 mb-6 shadow-sm bg-white">
              <h3 className="font-semibold mb-4 text-left">Pre University (12th Standard) <span className="text-red-500">*</span></h3>

              <div className="flex flex-col mb-3 text-left">
                <span className="text-sm text-gray-700 mb-1">Institution Name</span>
                <input
                  value={education.pu.institutionName}
                  onChange={(e) => setEducation((ed) => ({ ...ed, pu: { ...ed.pu, institutionName: e.target.value } }))}
                  type="text"
                  placeholder="Enter Institute Name"
                  className="border border-gray-300 p-2 rounded w-full"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                <div className="flex flex-col text-left">
                  <span className="text-sm text-gray-700 mb-1">Board Type</span>
                  <select
                    value={education.pu.boardType}
                    onChange={(e) => setEducation((ed) => ({ ...ed, pu: { ...ed.pu, boardType: e.target.value } }))}
                    className="border border-gray-300 p-2 rounded w-full"
                  >
                    <option value="">Select Board Type</option>
                    {boardTypeOptions.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col text-left">
                  <span className="text-sm text-gray-700 mb-1">Subject Stream</span>
                  <select
                    value={education.pu.subjectStream}
                    onChange={(e) => setEducation((ed) => ({ ...ed, pu: { ...ed.pu, subjectStream: e.target.value } }))}
                    className="border border-gray-300 p-2 rounded w-full"
                  >
                    <option value="">Select Subject Stream</option>
                    {puStreamOptions.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex flex-col text-left">
                  <span className="text-sm text-gray-700 mb-1">Year of Passing</span>
                  <input
                    value={education.pu.yearOfPassing}
                    onChange={(e) => setEducation((ed) => ({ ...ed, pu: { ...ed.pu, yearOfPassing: e.target.value } }))}
                    type="date"
                    className="border border-gray-300 p-2 rounded w-full"
                  />
                </div>

                <div className="flex flex-col text-left">
                  <span className="text-sm text-gray-700 mb-1">Result Format</span>
                  <select
                    value={education.pu.resultFormat}
                    onChange={(e) => setEducation((ed) => ({ ...ed, pu: { ...ed.pu, resultFormat: e.target.value } }))}
                    className="border border-gray-300 p-2 rounded w-full"
                  >
                    <option value="">Select Result Format</option>
                    {resultFormatOptions.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col text-left">
                  <span className="text-sm text-gray-700 mb-1">Result</span>
                  <input
                    value={education.pu.result}
                    onChange={(e) => setEducation((ed) => ({ ...ed, pu: { ...ed.pu, result: e.target.value } }))}
                    type="text"
                    placeholder="Enter Result"
                    className="border border-gray-300 p-2 rounded w-full"
                  />
                </div>
              </div>
            </div>

            {education.higher.map((h, hi) => (
              <div key={hi} className="border border-gray-300 rounded-xl p-5 shadow-sm bg-white mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold mb-4 text-left">Higher Education <span className="text-red-500">*</span>{education.higher.length > 1 ? ` - ${hi + 1}` : ""}</h3>
                  {hi > 0 && (
                    <button
                      onClick={() =>
                        setEducation((ed) => ({
                          ...ed,
                          higher: ed.higher.filter((_, i) => i !== hi),
                        }))
                      }
                      className="hover:bg-gray-100 p-2 rounded-lg"
                      title="Remove education"
                    >
                      <X className="w-5 h-5 text-gray-600" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                  <div className="flex flex-col text-left">
                    <span className="text-sm text-gray-700 mb-1">Degree</span>
                    <select
                      value={h.degree}
                      onChange={(e) =>
                        setEducation((ed) => ({
                          ...ed,
                          higher: ed.higher.map((item, i) => (i === hi ? { ...item, degree: e.target.value } : item)),
                        }))
                      }
                      className="border border-gray-300 p-2 rounded w-full"
                    >
                      <option value="">Select Degree</option>
                      {degreeOptions.map((opt) => (
                        <option key={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col text-left">
                    <span className="text-sm text-gray-700 mb-1">Field of Study</span>
                    <select
                      value={h.fieldOfStudy}
                      onChange={(e) =>
                        setEducation((ed) => ({
                          ...ed,
                          higher: ed.higher.map((item, i) => (i === hi ? { ...item, fieldOfStudy: e.target.value } : item)),
                        }))
                      }
                      className="border border-gray-300 p-2 rounded w-full"
                    >
                      <option value="">Select Field of Study</option>
                      {fieldOfStudyOptions.map((opt) => (
                        <option key={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col mb-3 text-left">
                  <span className="text-sm text-gray-700 mb-1">Institution Name</span>
                  <input
                    value={h.institutionName}
                    onChange={(e) =>
                      setEducation((ed) => ({
                        ...ed,
                        higher: ed.higher.map((item, i) => (i === hi ? { ...item, institutionName: e.target.value } : item)),
                      }))
                    }
                    type="text"
                    placeholder="Enter Institute Name"
                    className="border border-gray-300 p-2 rounded w-full"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="flex flex-col text-left">
                    <span className="text-sm text-gray-700 mb-1">Year of Passing</span>
                    <input
                      value={h.yearOfPassing}
                      onChange={(e) =>
                        setEducation((ed) => ({
                          ...ed,
                          higher: ed.higher.map((item, i) => (i === hi ? { ...item, yearOfPassing: e.target.value } : item)),
                        }))
                      }
                      type="date"
                      className="border border-gray-300 p-2 rounded w-full"
                    />
                  </div>

                  <div className="flex flex-col text-left">
                    <span className="text-sm text-gray-700 mb-1">Result Format</span>
                    <select
                      value={h.resultFormat}
                      onChange={(e) =>
                        setEducation((ed) => ({
                          ...ed,
                          higher: ed.higher.map((item, i) => (i === hi ? { ...item, resultFormat: e.target.value } : item)),
                        }))
                      }
                      className="border border-gray-300 p-2 rounded w-full"
                    >
                      <option>Select Format</option>
                      {resultFormatOptions.map((format) => (
                        <option key={format}>{format}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col text-left">
                    <span className="text-sm text-gray-700 mb-1">Result</span>
                    <input
                      value={h.result}
                      onChange={(e) =>
                        setEducation((ed) => ({
                          ...ed,
                          higher: ed.higher.map((item, i) => (i === hi ? { ...item, result: e.target.value } : item)),
                        }))
                      }
                      type="text"
                      placeholder="Enter Result"
                      className="border border-gray-300 p-2 rounded w-full"
                    />
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={() =>
                setEducation((ed) => ({
                  ...ed,
                  higher: [
                    ...ed.higher,
                    {
                      degree: "",
                      fieldOfStudy: "",
                      institutionName: "",
                      yearOfPassing: "",
                      resultFormat: "",
                      result: "",
                    },
                  ],
                }))
              }
              className="mt-2 flex items-center text-blue-700 font-medium text-sm hover:text-blue-900"
            >
              <Plus className="w-5 h-5 mr-1" /> Add Education
            </button>

            <div className="flex justify-between mt-6">
    <button
  onClick={prev}
  className="text-[#031D4F] rounded-[500px]     cursor-pointer
 border border-[#031D4F] flex items-center justify-center"
  style={{
    width: "114px",
    height: "40px",
    padding: "12px",
    gap: "40px",
    opacity: 1,
    boxShadow: "1px 4px 8px 2px #0000001A",
    backgroundColor: "white",
    
  }}
>
  Previous
</button>

<button
  onClick={next}
  className="
    text-white 
    rounded-[500px] 
    flex items-center justify-center
    cursor-pointer
    transition-all
    duration-200
    hover:opacity-90
    hover:scale-[1.03]
    hover:shadow-lg
  "
  style={{
    backgroundColor: "#031D4F",
    width: "114px",
    height: "40px",
    padding: "12px",
    boxShadow: "1px 4px 8px 2px #0000001A"
  }}
>
  Next
</button>


            </div>
          </div>
        )}

        {/* ---------- STEP: EXPERIENCE ---------- */}
        {step === 2 && (
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-6">Step 3: Experience</h1>

            <div className="space-y-6">
              {experiences.map((exp, idx) => (
                <div key={idx} className="bg-white shadow-md border border-gray-200 rounded-xl p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold">Work Experience {idx + 1}</h2>
                    {idx > 0 && (
                      <button onClick={() => removeExperience(idx)} className="hover:bg-gray-100 p-2 rounded-lg">
                        <X className="w-5 h-5 text-gray-600" />
                      </button>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Company Name</label>
                      <input value={exp.companyName} onChange={(e)=> updateExperience(idx, "companyName", e.target.value)} type="text" placeholder="Enter Company Name" className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-lg text-sm"/>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700">Job Title / Role</label>
                      <input value={exp.jobTitle} onChange={(e)=> updateExperience(idx, "jobTitle", e.target.value)} type="text" placeholder="Enter Job Title" className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-lg text-sm"/>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700">Employment Type</label>
                      <select value={exp.employmentType} onChange={(e)=> updateExperience(idx, "employmentType", e.target.value)} className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-lg text-sm bg-white">
                        <option value="">Select Employment Type</option>
                        {employmentTypeOptions.map((opt) => (
                          <option key={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Location</label>
                        <select value={exp.location} onChange={(e)=> updateExperience(idx, "location", e.target.value)} className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-lg text-sm bg-white">
                          <option value="">Select Location</option>
                          {experienceLocationOptions.map((opt) => (
                            <option key={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700">Work Mode</label>
                        <select value={exp.workMode} onChange={(e)=> updateExperience(idx, "workMode", e.target.value)} className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-lg text-sm bg-white">
                          <option value="">Select Work Mode</option>
                          {workModeOptions.map((opt) => (
                            <option key={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Start Date</label>
                        <div className="relative">
                          <input
                            value={exp.startDate}
                            onChange={(e) => {
                              const v = e.target.value;
                              updateExperience(idx, "startDate", v);
                              if (exp.endDate && exp.endDate < v) {
                                updateExperience(idx, "endDate", "");
                              }
                            }}
                            type="date"
                            max={exp.endDate || undefined}
                            className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-lg text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700">End Date</label>
                        <div className="relative">
                          <input
                            value={exp.endDate}
                            onChange={(e) => updateExperience(idx, "endDate", e.target.value)}
                            type="date"
                            min={exp.startDate || undefined}
                            disabled={!!exp.currentlyWorking}
                            className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-lg text-sm disabled:bg-gray-100"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        checked={!!exp.currentlyWorking}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          updateExperience(idx, "currentlyWorking", checked);
                          if (checked) {
                            updateExperience(idx, "endDate", "");
                          }
                        }}
                        type="checkbox"
                        className="w-4 h-4"
                      />
                      <label className="text-sm text-gray-700">Currently Working here</label>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700">Description</label>
                      <textarea value={exp.description} onChange={(e)=> updateExperience(idx, "description", e.target.value)} rows={5} placeholder="Provide Description / Projects of your Work" className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-lg text-sm resize-none"></textarea>
                    </div>
                  </div>
                </div>
              ))}

              <button onClick={addExperience} className="mt-2 flex items-center text-blue-700 font-medium text-sm hover:text-blue-900">
                <Plus className="w-5 h-5 mr-1" /> Add Experience
              </button>

              <div className="flex justify-between mt-10">
                <button
  onClick={prev}
  className="text-[#031D4F]  cursor-pointer rounded-[500px] border border-[#031D4F] flex items-center justify-center"
  style={{
    width: "114px",
    height: "40px",
    padding: "12px",
    gap: "40px",
    opacity: 1,
    boxShadow: "1px 4px 8px 2px #0000001A",
    backgroundColor: "white",
  }}
>
  Previous
</button>

<button
  onClick={next}
  className="
    text-white 
    rounded-[500px] 
    flex items-center justify-center
    cursor-pointer
    transition-all
    duration-200
    hover:opacity-90
    hover:scale-[1.03]
    hover:shadow-lg
  "
  style={{
    backgroundColor: "#031D4F",
    width: "114px",
    height: "40px",
    padding: "12px",
    boxShadow: "1px 4px 8px 2px #0000001A"
  }}
>
  Next
</button>

              </div>
            </div>
          </div>
        )}

        {/* ---------- STEP: PROJECTS ---------- */}
        {step === 3 && (
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-6">Step 4: Projects</h1>

            <div className="space-y-6">
              {projects.map((proj, idx) => (
                <div key={idx} className="bg-white shadow-md border border-gray-200 rounded-xl p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold">Project {idx + 1}</h2>
                    {idx > 0 && (
                      <button onClick={() => removeProject(idx)} className="hover:bg-gray-100 p-2 rounded-lg">
                        <X className="w-5 h-5 text-gray-600" />
                      </button>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Project Title</label>
                      <input
                        type="text"
                        placeholder="Enter Project Title"
                        value={proj.projectTitle}
                        onChange={(e) => updateProjectField(idx, "projectTitle", e.target.value)}
                        className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-lg text-sm"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700">Project Type</label>
                      <select
                        value={proj.projectType}
                        onChange={(e) => updateProjectField(idx, "projectType", e.target.value)}
                        className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-lg text-sm bg-white"
                      >
                        <option value="">Select Project Type</option>
                        <option value="web">Web Application</option>
                        <option value="mobile">Mobile Application</option>
                        <option value="desktop">Desktop Application</option>
                        <option value="ai">AI/ML</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Start Date</label>
                        <input
                          type="date"
                          value={proj.startDate}
                          onChange={(e) => {
                            const v = e.target.value;
                            updateProjectField(idx, "startDate", v);
                            if (proj.endDate && proj.endDate < v) {
                              updateProjectField(idx, "endDate", "");
                            }
                          }}
                          className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-lg text-sm"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700">End Date</label>
                        <input
                          type="date"
                          value={proj.endDate}
                          onChange={(e) => updateProjectField(idx, "endDate", e.target.value)}
                          min={proj.startDate || undefined}
                          disabled={proj.currentlyWorking}
                          className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-lg text-sm disabled:bg-gray-100"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        checked={proj.currentlyWorking}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          updateProjectField(idx, "currentlyWorking", checked);
                          if (checked) {
                            updateProjectField(idx, "endDate", "");
                          }
                        }}
                        type="checkbox"
                        className="w-4 h-4"
                      />
                      <label className="text-sm text-gray-700">Currently Working</label>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700">Description</label>
                      <textarea
                        placeholder="Provide Description of your project..."
                        value={proj.description}
                        onChange={(e) => updateProjectField(idx, "description", e.target.value)}
                        rows={5}
                        className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-lg text-sm resize-none"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700">Roles & Responsibilities</label>
                      <textarea
                        placeholder="Provide your roles & responsibilities in the project..."
                        value={proj.rolesResponsibilities}
                        onChange={(e) => updateProjectField(idx, "rolesResponsibilities", e.target.value)}
                        rows={5}
                        className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-lg text-sm resize-none"
                      />
                    </div>
                  </div>
                </div>
              ))}

              <button onClick={addProject} className="mt-2 flex items-center text-blue-700 font-medium text-sm hover:text-blue-900">
                <Plus className="w-5 h-5 mr-1" /> Add Project
              </button>

              <div className="flex justify-between mt-10">
                <button
                  onClick={prev}
                  className="text-[#031D4F]    cursor-pointer rounded-[500px] border border-[#031D4F] flex items-center justify-center"
                  style={{
                    width: "114px",
                    height: "40px",
                    padding: "12px",
                    gap: "40px",
                    opacity: 1,
                    boxShadow: "1px 4px 8px 2px #0000001A",
                    backgroundColor: "white",
                  }}
                >
                  Previous
                </button>
<button
  onClick={next}
  className="
    text-white 
    rounded-[500px] 
    flex items-center justify-center
    cursor-pointer
    transition-all
    duration-200
    hover:opacity-90
    hover:scale-[1.03]
    hover:shadow-lg
  "
  style={{
    backgroundColor: "#031D4F",
    width: "114px",
    height: "40px",
    padding: "12px",
    boxShadow: "1px 4px 8px 2px #0000001A"
  }}
>
  Next
</button>

              </div>
            </div>
          </div>
        )}

        {/* ---------- STEP: SKILLS & LINKS ---------- */}
        {step === 4 && (
          <div>
            <div className="">
              <h2 className="text-xl font-semibold mb-6">Step 5: Skill(s) & Link(s)</h2>

              <div className="border border-gray-300 rounded-2xl p-6 mb-10">
                <h3 className="font-semibold mb-4">Skills <span className="text-red-500">*</span></h3>

                <label className="text-sm font-medium">Hard/Technical Skills</label>
                <input
                  value={hardSkillInput}
                  onChange={(e) => setHardSkillInput(e.target.value)}
                  onKeyDown={onHardKey}
                  placeholder="Add skill (press Enter)"
                  className="w-full border  border-gray-300 rounded-xl px-4 py-3 mt-1 mb-3"
                />

                <div className="flex flex-wrap gap-3 mb-6">
                  {hardSkills.map((skill) => (
                    <div key={skill} className="px-4 py-2 bg-gray-100 rounded-full flex items-center gap-2 text-sm">
                      {skill}
                      <button onClick={() => removeHard(skill)}>✕</button>
                    </div>
                  ))}
                </div>

                <label className="text-sm font-medium">Soft Skills</label>
                <input
                  value={softSkillInput}
                  onChange={(e) => setSoftSkillInput(e.target.value)}
                  onKeyDown={onSoftKey}
                  placeholder="Add skill (press Enter)"
                  className="w-full border  border-gray-300 rounded-xl px-4 py-3 mt-1 mb-3"
                />

                <div className="flex flex-wrap gap-3">
                  {softSkills.map((skill) => (
                    <div key={skill} className="px-4 py-2 bg-gray-100 rounded-full flex items-center gap-2 text-sm">
                      {skill}
                      <button onClick={() => removeSoft(skill)}>✕</button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-gray-300 rounded-2xl p-6 mb-10">
                <h3 className="font-semibold mb-4">Links</h3>

                <label className="text-sm font-medium">LinkedIn Profile</label>
                <input
                  value={links.linkedIn}
                  onChange={(e) => updateLinks("linkedIn", e.target.value)}
                  placeholder="Enter LinkedIn profile link..."
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 mt-1 mb-4"
                />

                <label className="text-sm font-medium">GitHub Profile</label>
                <input
                  value={links.github}
                  onChange={(e) => updateLinks("github", e.target.value)}
                  placeholder="Enter GitHub profile link..."
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 mt-1 mb-4"
                />

                <label className="text-sm font-medium">Portfolio URL</label>
                <input
                  value={links.portfolio}
                  onChange={(e) => updateLinks("portfolio", e.target.value)}
                  placeholder="Enter Portfolio URL..."
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 mt-1 mb-4"
                />

                <label className="text-sm font-medium">Portfolio Description</label>
                <textarea
                  value={links.portfolioDescription}
                  onChange={(e) => updateLinks("portfolioDescription", e.target.value)}
                  placeholder="Provide Portfolio Description..."
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 mt-1 h-32"
                />
              </div>

              <div className="flex justify-between mt-10">
                                <button
  onClick={prev}
  className="text-[#031D4F] rounded-[500px] cursor-pointer border border-[#031D4F] flex items-center justify-center"
  style={{
    width: "114px",
    height: "40px",
    padding: "12px",
    gap: "40px",
    opacity: 1,
    boxShadow: "1px 4px 8px 2px #0000001A",
    backgroundColor: "white",
  }}
>
  Previous
</button>

<button
  onClick={next}
  className="
    text-white 
    rounded-[500px] 
    flex items-center justify-center
    cursor-pointer
    transition-all
    duration-200
    hover:opacity-90
    hover:scale-[1.03]
    hover:shadow-lg
  "
  style={{
    backgroundColor: "#031D4F",
    width: "114px",
    height: "40px",
    padding: "12px",
    boxShadow: "1px 4px 8px 2px #0000001A"
  }}
>
  Next
</button>
              </div>
            </div>
          </div>
        )}

        {/* ---------- STEP: CERTIFICATION ---------- */}
        {step === 5 && (
          <div>
            <h2 className="text-xl font-semibold mb-8">Step 6: Certification</h2>

            {certificates.map((c, i) => (
              <div key={i} className="border border-gray-300 rounded-2xl p-6 mb-8 relative bg-white shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-lg">Certificate - {i + 1}</h3>
                  {i > 0 && (
                    <button onClick={() => removeCertificate(i)} className="text-xl font-bold text-gray-500 hover:text-red-600">✕</button>
                  )}
                </div>

                <label className="text-sm font-medium">Certificate Title</label>
                <input value={c.title} onChange={(e)=> updateCertificateField(i, "title", e.target.value)} placeholder="Enter Certificate Title" className="w-full border border-gray-300 rounded-xl px-4 py-3 mt-1 mb-4" />

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Start Date</label>
                    <input type="date" value={c.startDate} onChange={(e)=> updateCertificateField(i, "startDate", e.target.value)} className="w-full border border-gray-300 rounded-xl px-4 py-3 mt-1 mb-4" />
                  </div>

                  <div>
                    <label className="text-sm font-medium">End Date</label>
                    <input type="date" value={c.endDate} onChange={(e)=> updateCertificateField(i, "endDate", e.target.value)} className="w-full border border-gray-300 rounded-xl px-4 py-3 mt-1 mb-4" />
                  </div>
                </div>

                <label className="text-sm font-medium">Domain</label>
                <input value={c.domain} onChange={(e)=> updateCertificateField(i, "domain", e.target.value)} placeholder="Enter Domain" className="w-full border border-gray-300 rounded-xl px-4 py-3 mt-1 mb-4" />

                <label className="text-sm font-medium">Certificate Provided By</label>
                <input value={c.providedBy} onChange={(e)=> updateCertificateField(i, "providedBy", e.target.value)} placeholder="Certificate Provided By" className="w-full border border-gray-300 rounded-xl px-4 py-3 mt-1 mb-4" />

                <label className="text-sm font-medium">Description</label>
                <textarea value={c.description} onChange={(e)=> updateCertificateField(i, "description", e.target.value)} placeholder="Provide Description..." className="w-full border border-gray-300 rounded-xl px-4 py-3 mt-1 h-28 mb-4" />

                <label className="text-sm font-medium">Upload Certificate Image</label>
                <div className="border border-gray-300 rounded-xl p-6 mt-1 flex justify-center items-center text-gray-600 text-sm cursor-pointer">
                  <input type="file" accept="image/*" onChange={(e)=> updateCertificateField(i, "image", e.target.files?.[0] || null)} />
                </div>
              </div>
            ))}

            <button onClick={addCertificate} className="text-blue-900 font-semibold flex items-center gap-2 mb-10"><span className="text-xl">+</span> Add Certificate</button>

            <div className="flex justify-between mt-6">
                              <button
  onClick={prev}
  className="text-[#031D4F] cursor-pointer rounded-[500px] border border-[#031D4F] flex items-center justify-center"
  style={{
    width: "114px",
    height: "40px",
    padding: "12px",
    gap: "40px",
    opacity: 1,
    boxShadow: "1px 4px 8px 2px #0000001A",
    backgroundColor: "white",
  }}
>Previous</button>

              <div className="flex gap-3">
                <button onClick={handleSubmit} className="px-8 py-3 bg-blue-900 cursor-pointer text-white rounded-full font-medium">Complete Profile</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
    </div>
  );
};

export default Personal_Details;
