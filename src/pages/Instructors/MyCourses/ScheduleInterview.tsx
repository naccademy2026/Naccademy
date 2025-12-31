import React, { useState, useEffect } from "react";
import { Calendar } from "lucide-react";

interface ScheduleInterviewProps {
  onClose: () => void;
  onSubmit?: (data: {
    date: string;
    time: string;
    mode: string;
    name: string;
    email: string;
  }) => void;
  editInterview?: any;
  editInterviewType?: "Scheduled" | "Completed" | null;
}

const styles = {
  backdrop: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.45)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1200,
    padding: "16px",
  } as React.CSSProperties,
  modal: {
    width: "100%",
    maxWidth: "600px",
    background: "#ffffff",
    borderRadius: "14px",
    padding: "28px 32px 24px",
    boxSizing: "border-box",
    maxHeight: "90vh",
    overflowY: "auto",
    fontFamily: "'Mada', sans-serif",
  } as React.CSSProperties,
  header: {
    textAlign: "center",
    marginBottom: "24px",
  } as React.CSSProperties,
  headerTitle: {
    fontSize: "clamp(18px, 5vw, 24px)",
    fontWeight: "600",
    color: "#001f5b",
    margin: 0,
  } as React.CSSProperties,
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  } as React.CSSProperties,
  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
  } as React.CSSProperties,
  field: {
    display: "flex",
    flexDirection: "column",
  } as React.CSSProperties,
  label: {
    marginBottom: "8px",
    fontSize: "clamp(12px, 3vw, 14px)",
    fontWeight: "500",
    color: "#1f2937",
  } as React.CSSProperties,
  input: {
    width: "100%",
    borderRadius: "8px",
    border: "1px solid #d3d6e0",
    padding: "10px 12px",
    fontSize: "clamp(12px, 3vw, 14px)",
    boxSizing: "border-box",
    fontFamily: "'Mada', sans-serif",
  } as React.CSSProperties,
  inputDisabled: {
    width: "100%",
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
    padding: "10px 12px",
    fontSize: "clamp(12px, 3vw, 14px)",
    boxSizing: "border-box",
    fontFamily: "'Mada', sans-serif",
    backgroundColor: "#f9fafb",
    color: "#9ca3af",
    cursor: "not-allowed",
  } as React.CSSProperties,
  inputWrapper: {
    position: "relative",
  } as React.CSSProperties,
  inputIcon: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#6b7280",
    cursor: "pointer",
  } as React.CSSProperties,
  select: {
    width: "100%",
    borderRadius: "8px",
    border: "1px solid #d3d6e0",
    padding: "10px 12px",
    fontSize: "clamp(12px, 3vw, 14px)",
    boxSizing: "border-box",
    fontFamily: "'Mada', sans-serif",
    backgroundColor: "#ffffff",
    cursor: "pointer",
  } as React.CSSProperties,
  actions: {
    display: "flex",
    justifyContent: "center",
    gap: "16px",
    marginTop: "24px",
    flexWrap: "wrap",
  } as React.CSSProperties,
  btn: {
    minWidth: "120px",
    padding: "10px 24px",
    borderRadius: "22px",
    border: "2px solid transparent",
    fontSize: "clamp(12px, 3vw, 14px)",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s",
    fontFamily: "'Mada', sans-serif",
  } as React.CSSProperties,
  btnOutline: {
    background: "#ffffff",
    borderColor: "#001f5b",
    color: "#001f5b",
  } as React.CSSProperties,
  btnPrimary: {
    background: "#001f5b",
    color: "#ffffff",
    border: "2px solid #001f5b",
  } as React.CSSProperties,
  calendarDropdown: {
    position: "absolute",
    top: "calc(100% + 4px)",
    left: 0,
    right: 0,
    background: "#ffffff",
    border: "1px solid #d3d6e0",
    borderRadius: "8px",
    padding: "16px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
    zIndex: 1000,
    minWidth: "280px",
    maxWidth: "100vw",
  } as React.CSSProperties,
  calendarHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
  } as React.CSSProperties,
  calendarTitle: {
    fontSize: "clamp(12px, 3vw, 14px)",
    fontWeight: "600",
    color: "#1f2937",
  } as React.CSSProperties,
  calendarNavBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "4px 8px",
    fontSize: "18px",
    color: "#6b7280",
  } as React.CSSProperties,
  calendarGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(7, 1fr)",
    gap: "4px",
  } as React.CSSProperties,
  dayLabel: {
    textAlign: "center",
    fontSize: "clamp(10px, 2vw, 12px)",
    fontWeight: "600",
    color: "#6b7280",
    padding: "8px 4px",
  } as React.CSSProperties,
  dayCell: {
    textAlign: "center",
    padding: "8px 4px",
    fontSize: "clamp(11px, 2.5vw, 13px)",
    cursor: "pointer",
    borderRadius: "4px",
    transition: "all 0.2s",
  } as React.CSSProperties,
  dayCellHover: {
    background: "#f3f4f6",
  } as React.CSSProperties,
  dayCellSelected: {
    background: "#001f5b",
    color: "#ffffff",
  } as React.CSSProperties,
  dayCellDisabled: {
    color: "#d1d5db",
    cursor: "not-allowed",
  } as React.CSSProperties,
};

const ScheduleInterview: React.FC<ScheduleInterviewProps> = ({ onClose, onSubmit, editInterview, editInterviewType }) => {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    mode: "",
    name: "",
    email: "",
    link: "",
  });
  const [showCalendar, setShowCalendar] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  // Initialize form with edit data if available
  useEffect(() => {
    if (editInterview) {
      setFormData({
        date: editInterview.date || "",
        time: editInterview.time || "",
        mode: editInterview.mode || "",
        name: editInterview.interviewee || "",
        email: editInterview.email || "",
        link: editInterview.link || "",
      });
    }
  }, [editInterview]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData);
    }
    onClose();
  };

  const formatDate = (date: Date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    return { daysInMonth, startingDayOfWeek };
  };

  const handleDateSelect = (day: number) => {
    const selectedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    setFormData(prev => ({ ...prev, date: formatDate(selectedDate) }));
    setShowCalendar(false);
  };

  const changeMonth = (offset: number) => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + offset, 1));
  };

  const renderCalendar = () => {
    const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);
    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(
        <div key={`empty-${i}`} style={{ ...styles.dayCell, ...styles.dayCellDisabled }}>
          
        </div>
      );
    }
    
    // Add cells for each day of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const isSelected = formData.date === formatDate(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day));
      const isHovered = hoveredDay === day;
      
      days.push(
        <div
          key={day}
          style={{
            ...styles.dayCell,
            ...(isSelected ? styles.dayCellSelected : {}),
            ...(isHovered && !isSelected ? styles.dayCellHover : {}),
          }}
          onClick={() => handleDateSelect(day)}
          onMouseEnter={() => setHoveredDay(day)}
          onMouseLeave={() => setHoveredDay(null)}
        >
          {day}
        </div>
      );
    }
    
    return days;
  };

  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');
        
        @media (max-width: 640px) {
          [data-modal-root] {
            padding: 8px !important;
          }
        }
      `}</style>
      
      <div style={styles.backdrop} onClick={onClose} data-modal-root>
        <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
          <div style={styles.header}>
            <h2 style={styles.headerTitle}>Schedule Interview</h2>
          </div>

          <form style={styles.form} onSubmit={handleSubmit}>
            <div style={{
              ...styles.row,
              gridTemplateColumns: window.innerWidth < 640 ? "1fr" : "1fr 1fr",
            }}>
              <div style={styles.field}>
                <label style={styles.label}>Date :</label>
                <div style={styles.inputWrapper}>
                  <input 
                    type="text" 
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    placeholder="dd/mm/yyyy" 
                    style={styles.input}
                    required
                    readOnly
                  />
                  <span 
                    style={styles.inputIcon}
                    onClick={() => setShowCalendar(!showCalendar)}
                  >
                    <Calendar size={18} />
                  </span>
                  
                  {showCalendar && (
                    <div style={{
                      ...styles.calendarDropdown,
                      left: window.innerWidth < 640 ? "-50%" : "0",
                    }} onClick={(e) => e.stopPropagation()}>
                      <div style={styles.calendarHeader}>
                        <button 
                          type="button"
                          style={styles.calendarNavBtn}
                          onClick={() => changeMonth(-1)}
                        >
                          ‹
                        </button>
                        <span style={styles.calendarTitle}>
                          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                        </span>
                        <button 
                          type="button"
                          style={styles.calendarNavBtn}
                          onClick={() => changeMonth(1)}
                        >
                          ›
                        </button>
                      </div>
                      
                      <div style={styles.calendarGrid}>
                        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                          <div key={day} style={styles.dayLabel}>{day}</div>
                        ))}
                        {renderCalendar()}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Time :</label>
                <input 
                  type="text"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  placeholder="00:00 AM/PM" 
                  style={styles.input}
                  required
                />
              </div>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Mode :</label>
              <select 
                name="mode"
                value={formData.mode}
                onChange={handleChange}
                style={styles.select}
                required
              >
                <option value="">Online/Offline</option>
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
              </select>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Name :</label>
              <input 
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Anil" 
                style={editInterview !== undefined ? styles.inputDisabled : styles.input}
                required
                disabled={editInterview !== undefined}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>mail id :</label>
              <input 
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="anil@gmail.com" 
                style={editInterview !== undefined ? styles.inputDisabled : styles.input}
                required
                disabled={editInterview !== undefined}
              />
            </div>

            {editInterview && editInterviewType === "Completed" && (
              <div style={styles.field}>
                <label style={styles.label}>Meeting Link :</label>
                <input 
                  type="url"
                  name="link"
                  value={formData.link}
                  onChange={handleChange}
                  placeholder="https://meet.google.com/..." 
                  style={styles.input}
                />
              </div>
            )}

            <div style={styles.actions}>
              <button
                type="button"
                onClick={onClose}
                style={{ ...styles.btn, ...styles.btnOutline }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{ ...styles.btn, ...styles.btnPrimary }}
              >
                Create
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default ScheduleInterview;