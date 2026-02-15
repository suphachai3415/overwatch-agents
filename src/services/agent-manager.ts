import axios from 'axios';

interface WebhookPayload {
    agentType?: string;
    task: any;
    [key: string]: any;
}

// Map of agent types to their respective endpoints
const AGENT_ENDPOINTS: Record<string, string> = {
    'research': process.env.RESEARCH_AGENT_URL || 'http://localhost:4001/task',
    'coder': process.env.CODER_AGENT_URL || 'http://localhost:4002/task',
    'manager': process.env.MANAGER_AGENT_URL || 'http://localhost:4003/task',
    'default': process.env.DEFAULT_AGENT_URL || 'http://localhost:4000/task'
};

export const distributeTask = async (payload: WebhookPayload) => {
    const { agentType = 'default', task } = payload;
    const endpoint = AGENT_ENDPOINTS[agentType] || AGENT_ENDPOINTS['default'];

    console.log(`[Agent Hub] Distributing task to ${agentType} agent at ${endpoint}`);

    // In a real scenario, this would call the sub-agent
    // For demonstration, we'll mock the call if it fails
    try {
        const response = await axios.post(endpoint, { task, metadata: payload });
        return response.data;
    } catch (error: any) {
        console.warn(`[Agent Hub] Could not reach agent ${agentType}, returning mock response.`);
        return {
            status: 'simulated',
            message: `Task ${JSON.stringify(task)} has been queued for ${agentType} agent.`,
            agent: agentType
        };
    }
};
