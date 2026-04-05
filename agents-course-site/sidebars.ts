import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Unit 0. Welcome to the course',
      items: [
        {type: 'doc', id: 'unit0/introduction', label: 'Welcome to the course 🤗'},
        {type: 'doc', id: 'unit0/onboarding', label: 'Onboarding'},
      ],
    },
    {
      type: 'category',
      label: 'Unit 1. Introduction to Agents',
      items: [
        {type: 'doc', id: 'unit1/introduction', label: 'Introduction'},
        {type: 'doc', id: 'unit1/what-are-agents', label: 'What is an Agent?'},
        {type: 'doc', id: 'unit1/what-are-llms', label: 'What are LLMs?'},
        {type: 'doc', id: 'unit1/messages-and-special-tokens', label: 'Messages and Special Tokens'},
        {type: 'doc', id: 'unit1/tools', label: 'What are Tools?'},
        {type: 'doc', id: 'unit1/agent-steps-and-structure', label: 'Understanding AI Agents through the Thought-Action-Observation Cycle'},
        {type: 'doc', id: 'unit1/thoughts', label: 'Thought, Internal Reasoning and the Re-Act Approach'},
        {type: 'doc', id: 'unit1/actions', label: 'Actions, Enabling the Agent to Engage with Its Environment'},
        {type: 'doc', id: 'unit1/observations', label: 'Observe, Integrating Feedback to Reflect and Adapt'},
        {type: 'doc', id: 'unit1/dummy-agent-library', label: 'Dummy Agent Library'},
        {type: 'doc', id: 'unit1/tutorial', label: "Let's Create Our First Agent Using smolagents"},
        {type: 'doc', id: 'unit1/conclusion', label: 'Conclusion'},
      ],
    },
    {
      type: 'category',
      label: 'Unit 2. Frameworks for AI Agents',
      items: [
        {type: 'doc', id: 'unit2/introduction', label: 'Frameworks for AI Agents'},
      ],
    },
    {
      type: 'category',
      label: 'Unit 2.1 The smolagents framework',
      items: [
        {type: 'doc', id: 'unit2/smolagents/introduction', label: 'Introduction to smolagents'},
        {type: 'doc', id: 'unit2/smolagents/why_use_smolagents', label: 'Why use smolagents?'},
        {type: 'doc', id: 'unit2/smolagents/code_agents', label: 'Building Agents That Use Code'},
        {type: 'doc', id: 'unit2/smolagents/tool_calling_agents', label: 'Writing actions as code snippets or JSON blobs'},
        {type: 'doc', id: 'unit2/smolagents/tools', label: 'Tools'},
        {type: 'doc', id: 'unit2/smolagents/retrieval_agents', label: 'Retrieval Agents'},
        {type: 'doc', id: 'unit2/smolagents/multi_agent_systems', label: 'Multi-Agent Systems'},
        {type: 'doc', id: 'unit2/smolagents/vision_agents', label: 'Vision and Browser agents'},
        {type: 'doc', id: 'unit2/smolagents/conclusion', label: 'Conclusion'},
      ],
    },
    {
      type: 'category',
      label: 'Unit 2.2 The LlamaIndex framework',
      items: [
        {type: 'doc', id: 'unit2/llama-index/introduction', label: 'Introduction to LLamaIndex'},
        {type: 'doc', id: 'unit2/llama-index/llama-hub', label: 'Introduction to LlamaHub'},
        {type: 'doc', id: 'unit2/llama-index/components', label: 'What are Components in LlamaIndex?'},
        {type: 'doc', id: 'unit2/llama-index/tools', label: 'Using Tools in LlamaIndex'},
        {type: 'doc', id: 'unit2/llama-index/agents', label: 'Using Agents in LlamaIndex'},
        {type: 'doc', id: 'unit2/llama-index/workflows', label: 'Creating Agentic Workflows in LlamaIndex'},
        {type: 'doc', id: 'unit2/llama-index/conclusion', label: 'Conclusion'},
      ],
    },
    {
      type: 'category',
      label: 'Unit 2.3 The LangGraph framework',
      items: [
        {type: 'doc', id: 'unit2/langgraph/introduction', label: 'Introduction to LangGraph'},
        {type: 'doc', id: 'unit2/langgraph/when_to_use_langgraph', label: 'What is LangGraph?'},
        {type: 'doc', id: 'unit2/langgraph/building_blocks', label: 'Building Blocks of LangGraph'},
        {type: 'doc', id: 'unit2/langgraph/first_graph', label: 'Building Your First LangGraph'},
        {type: 'doc', id: 'unit2/langgraph/document_analysis_agent', label: 'Document Analysis Graph'},
        {type: 'doc', id: 'unit2/langgraph/conclusion', label: 'Conclusion'},
      ],
    },
    {
      type: 'category',
      label: 'Unit 3. Use Case for Agentic RAG',
      items: [
        {type: 'doc', id: 'unit3/agentic-rag/introduction', label: 'Introduction to Use Case for Agentic RAG'},
        {type: 'doc', id: 'unit3/agentic-rag/agentic-rag', label: 'Agentic Retrieval Augmented Generation (RAG)'},
        {type: 'doc', id: 'unit3/agentic-rag/invitees', label: 'Creating a RAG Tool for Guest Stories'},
        {type: 'doc', id: 'unit3/agentic-rag/tools', label: 'Building and Integrating Tools for Your Agent'},
        {type: 'doc', id: 'unit3/agentic-rag/agent', label: 'Creating Your Gala Agent'},
        {type: 'doc', id: 'unit3/agentic-rag/conclusion', label: 'Conclusion'},
      ],
    },
    {
      type: 'category',
      label: 'Unit 4. Final Project - Create, Test, and Certify Your Agent',
      items: [
        {type: 'doc', id: 'unit4/introduction', label: 'Introduction to the Final Unit'},
        {type: 'doc', id: 'unit4/what-is-gaia', label: 'What is GAIA?'},
        {type: 'doc', id: 'unit4/conclusion', label: 'Conclusion of the Course'},
        {type: 'doc', id: 'unit4/additional-readings', label: 'What Should You Learn Now?'},
      ],
    },
    {
      type: 'category',
      label: 'Bonus Unit 1. Fine-tuning an LLM for Function-calling',
      items: [
        {type: 'doc', id: 'bonus-unit1/introduction', label: 'Introduction'},
        {type: 'doc', id: 'bonus-unit1/what-is-function-calling', label: 'What is Function Calling?'},
        {type: 'doc', id: 'bonus-unit1/fine-tuning', label: "Let's Fine-Tune your model for Function-calling"},
        {type: 'doc', id: 'bonus-unit1/conclusion', label: 'Conclusion'},
      ],
    },
    {
      type: 'category',
      label: 'Bonus Unit 2. Agent Observability and Evaluation',
      items: [
        {type: 'doc', id: 'bonus-unit2/introduction', label: 'Introduction'},
        {type: 'doc', id: 'bonus-unit2/what-is-agent-observability-and-evaluation', label: 'What is agent observability and evaluation?'},
        {type: 'doc', id: 'bonus-unit2/monitoring-and-evaluating-agents-notebook', label: 'Monitoring and evaluating agents'},
      ],
    },
    {
      type: 'category',
      label: 'Bonus Unit 3. Agents in Games with Pokemon',
      items: [
        {type: 'doc', id: 'bonus-unit3/introduction', label: 'Introduction'},
        {type: 'doc', id: 'bonus-unit3/state-of-art', label: 'The State of the Art in Using LLMs in Games'},
        {type: 'doc', id: 'bonus-unit3/from-llm-to-agents', label: 'From LLMs to AI Agents'},
        {type: 'doc', id: 'bonus-unit3/building_your_pokemon_agent', label: 'Build Your Own Pokémon Battle Agent'},
        {type: 'doc', id: 'bonus-unit3/launching_agent_battle', label: 'Launching Your Pokémon Battle Agent'},
        {type: 'doc', id: 'bonus-unit3/conclusion', label: 'Conclusion'},
      ],
    },
  ],
   
};

export default sidebars;