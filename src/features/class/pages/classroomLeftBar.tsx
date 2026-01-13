import { GraduationCapIcon } from "lucide-react";
import { ClassroomBadge } from "../components/ClassesBadge";
import type { Classroom } from "../types/classroom";
import { useClassroomLeftBar } from "../hooks/useClassesQuery";

export const ClassroomLeftBar = () => {
  const {
    classrooms,
    selectedClassroom,
    isLoading,
    isError,
    onSelectClassroom,
  } = useClassroomLeftBar();

  if (isLoading) return <div className="w-20 bg-[#2d3748] h-screen" />;
  if (isError) return null;

  return (
    <aside className="flex flex-col items-center h-screen bg-[#2d3343] py-4 px-4 gap-4 border-r border-black/10">
      <div className="mb-2 p-3 bg-[#1a202c] rounded-2xl text-white">
        <GraduationCapIcon size={28} />
      </div>

      <div>
        {classrooms.map((classroom: Classroom) => (
          <ClassroomBadge
            key={classroom.id}
            classroom={classroom}
            isActive={selectedClassroom?.id === classroom.id}
            onClick={onSelectClassroom}
          />
        ))}
      </div>
    </aside>
  );
};
