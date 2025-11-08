import { apiClient } from './client';
import { BUSINESS_TYPES } from '@/lib/constants';
import { mockBusinesses } from './mockData';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const recommendationsApi = {
  getRecommendations: async (location: string) => {
    await delay(800);
    
    // Analyze existing businesses in location
    const locationBusinesses = mockBusinesses.filter(b => 
      b.address.city.toLowerCase().includes(location.toLowerCase()) ||
      b.address.state.toLowerCase().includes(location.toLowerCase())
    );
    
    const existingTypes = new Set(locationBusinesses.map(b => b.type));
    const allTypes = BUSINESS_TYPES;
    
    const recommendations = allTypes
      .filter(type => !existingTypes.has(type))
      .map((type, index) => ({
        id: `rec-${index}`,
        businessType: type,
        reason: `No ${type} businesses found in ${location}. High market opportunity.`,
        priority: index + 1,
      }))
      .slice(0, 5);
    
    // If we have recommendations, return them
    if (recommendations.length > 0) {
      return recommendations;
    }
    
    // Otherwise, suggest types with low competition
    const typeCounts: Record<string, number> = {};
    locationBusinesses.forEach(b => {
      typeCounts[b.type] = (typeCounts[b.type] || 0) + 1;
    });
    
    const lowCompetitionTypes = Object.entries(typeCounts)
      .filter(([_, count]) => count <= 2)
      .map(([type]) => ({
        id: `rec-${type}`,
        businessType: type,
        reason: `Only ${typeCounts[type]} ${type} business(es) in ${location}. Room for competition.`,
        priority: typeCounts[type],
      }))
      .sort((a, b) => a.priority - b.priority)
      .slice(0, 5);
    
    return lowCompetitionTypes.length > 0 
      ? lowCompetitionTypes 
      : [{
          id: 'rec-1',
          businessType: 'Service',
          reason: 'Service businesses are always in demand.',
          priority: 1,
        }];
  },
};

