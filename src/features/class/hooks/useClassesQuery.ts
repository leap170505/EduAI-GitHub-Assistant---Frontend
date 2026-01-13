import { useQuery } from "@tanstack/react-query";
import { getClassrooms } from "../apis/fetchClasses";
import { useClassroomStore } from "../stores/classroomStore";
import type { Classroom } from "../types/classroom";

export const useClassroomLeftBar = () => {
  const { data, isLoading, isError } = useQuery<Classroom[]>({
    queryKey: ["classrooms"],
    queryFn: getClassrooms,
  });

  const selectedClassroom = useClassroomStore(
    (state) => state.selectedClassroom
  );

  const setSelectedClassroom = useClassroomStore(
    (state) => state.setSelectedClassroom
  );

  const onSelectClassroom = (classroom: Classroom) => {
    setSelectedClassroom(classroom);
  };

  return {
    classrooms: data ?? [],
    selectedClassroom,
    isLoading,
    isError,
    onSelectClassroom,
  };
};
