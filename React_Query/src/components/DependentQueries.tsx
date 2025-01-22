import { useQuery } from "@tanstack/react-query";
import axios from "axios";

function getSemesterDetails(departmentId: string) {
  return axios.get(`http://localhost:5000/department/${departmentId}`);
}
function getCourses(semesterId: string) {
  return axios.get(`http://localhost:5000/courses/${semesterId}`);
}
type DepartmentId = {
  departmentId: string;
};

function DependentQueries({ departmentId }: DepartmentId) {
  const { data: department } = useQuery({
    queryKey: ["department"],
    queryFn: () => getSemesterDetails(departmentId),
  });
  const semesterId = department?.data.semesterId;

  useQuery({
    queryKey: ["courses"],
    queryFn: () => getCourses(semesterId),
    enabled: !!semesterId,
  });
  return <div>DependentQueries</div>;
}

export default DependentQueries;
