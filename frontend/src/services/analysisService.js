import api from "./api";

export const analyzeResume = async ({
  resume,
  jobDescription,
}) => {
  const formData = new FormData();

  formData.append("resume", resume);
  formData.append("job_description", jobDescription);

  const response = await api.post(
    "/analyze",
    formData
  );

  return response.data;
};