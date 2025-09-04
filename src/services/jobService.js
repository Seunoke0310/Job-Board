import axios from 'axios';

const API_URL = 'https://remotive.com/api/remote-jobs'; 

export const getJobs = async (query = '') => {
  try {
    const response = await axios.get(API_URL, {
      params: { search: query.trim().toLowerCase() },
    });

    console.log("Query:", query);
    console.log("Jobs returned:", response.data.jobs.length);

    return response.data.jobs;
  } catch (error) {
    console.error('Error fetching jobs:', error);
    return [];
  }
};
