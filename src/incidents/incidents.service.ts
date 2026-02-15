import axios from 'axios';

interface Incident {
    id?: string;
    title: string;
    description: string;
    priority: 'LOW' | 'MEDIUM' | 'HIGH';
    status: string;
    [key: string]: any;
}

export class IncidentsService {
    async create(incident: Incident): Promise<Incident> {
        // Mock save to database
        console.log(`[IncidentsService] Saving incident to DB:`, incident.title);
        const savedIncident = { ...incident, id: Math.random().toString(36).substr(2, 9) };

        // Logistic check for high priority
        if (savedIncident.priority === 'HIGH') {
            this.dispatchHighPriorityIncident(savedIncident);
        }

        return savedIncident;
    }

    private dispatchHighPriorityIncident(incident: Incident): void {
        const dispatchUrl = 'http://localhost:4000/dispatch';
        const payload = {
            ...incident,
            timestamp: new Date()
        };

        console.log(`[IncidentsService] HIGH Priority detected. Dispatching to ${dispatchUrl}...`);

        // Fire and Forget (ห้าม await)
        axios.post(dispatchUrl, payload)
            .then(response => {
                console.log(`[IncidentsService] Dispatch successful:`, response.data);
            })
            .catch(error => {
                console.error(`[IncidentsService] Dispatch failed:`, error.message);
            });
    }
}

export const incidentsService = new IncidentsService();
