import api from './api';

export const getJobRecommendations = async () => {
    const { data } = await api.get('/jobs/recommendations');
    return data;
};

export const analyzeResumeMatch = (userSkills, jobSkills) => {
    if (!userSkills || !jobSkills) return 0;
    
    const matchedSkills = userSkills.filter(skill => 
        jobSkills.some(js => js.toLowerCase() === skill.toLowerCase())
    );
    
    return Math.round((matchedSkills.length / jobSkills.length) * 100);
};
