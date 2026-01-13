import type { Classroom } from "../types/classroom";

interface ClassroomBadgeProps {
  classroom: Classroom;
  isActive: boolean,
  onClick: (classroom: Classroom) => void;
}

export const ClassroomBadge = ({
  classroom,
  isActive,
  onClick,
}: ClassroomBadgeProps) => {
  return (
    // <div
    //   onClick={() => onClick(classroom)}
    //   className="mb-2 p-3 bg-[#1a202c] rounded-2xl text-white"
    // >
    //   <img
    //     src={classroom.logo}
    //     alt={classroom.name}
    //     className="w-8 h-8 rounded-2xl"
    //   />
    // </div>
    <button
      onClick={() => onClick(classroom)}
      // Added "title" to show the name on hover
      title={classroom.name}
      // Added "hover:bg-[#2d3748]" and "transition-colors" for a better feel
      aria-pressed={isActive}
      className={`
        mb-2 p-3 rounded-2xl text-white cursor-pointer group
        transition-all duration-200
        ${
          isActive
            ? "bg-[#2d3748]"
            : "bg-[#1a202c] hover:bg-[#2d3748]"
        }
      `}
    >
      <img
        src={classroom.logo}
        alt={classroom.name}
        // Added "group-hover:scale-110" for a subtle zoom effect on the logo
         className={`
          w-8 h-8 rounded-lg transition-transform duration-200
          ${isActive ? "scale-110" : "group-hover:scale-105"}
        `}
      />
    </button>
  );
};