import { createContext, useContext, useEffect, useState } from 'react';
import { createInitialData, getTodayLocal } from '../data/seedData';

const STORAGE_KEY = 'salesflow_crm_v1';
const SalesContext = createContext(null);

function generateId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function SalesProvider({ children }) {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : createInitialData();
    } catch {
      return createInitialData();
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const addLead = (lead) => {
    const newLead = {
      ...lead,
      id: generateId('lead'),
      createdAt: getTodayLocal(),
    };
    setData((prev) => ({ ...prev, leads: [newLead, ...prev.leads] }));
    return newLead;
  };

  const deleteLead = (leadId) => {
    setData((prev) => {
      const removedOppIds = prev.opportunities
        .filter((opp) => opp.leadId === leadId)
        .map((opp) => opp.id);

      return {
        leads: prev.leads.filter((lead) => lead.id !== leadId),
        opportunities: prev.opportunities.filter((opp) => opp.leadId !== leadId),
        quotes: prev.quotes.filter((q) => !removedOppIds.includes(q.opportunityId)),
        activities: prev.activities.filter((a) => !removedOppIds.includes(a.opportunityId)),
      };
    });
  };

  const addOpportunity = (opportunity) => {
    const newOpp = {
      ...opportunity,
      id: generateId('opp'),
      value: Number(opportunity.value) || 0,
      createdAt: getTodayLocal(),
    };
    setData((prev) => ({
      ...prev,
      opportunities: [newOpp, ...prev.opportunities],
    }));
    return newOpp;
  };

  const updateOpportunityStage = (oppId, stage) => {
    setData((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((opp) =>
        opp.id === oppId ? { ...opp, stage } : opp
      ),
    }));
  };

  const deleteOpportunity = (oppId) => {
    setData((prev) => ({
      ...prev,
      opportunities: prev.opportunities.filter((opp) => opp.id !== oppId),
      quotes: prev.quotes.filter((q) => q.opportunityId !== oppId),
      activities: prev.activities.filter((a) => a.opportunityId !== oppId),
    }));
  };

  const addQuote = (quote) => {
    setData((prev) => {
      const nextNumber = String(prev.quotes.length + 1).padStart(3, '0');
      const newQuote = {
        ...quote,
        id: generateId('quote'),
        folio: `COT-${nextNumber}`,
        amount: Number(quote.amount) || 0,
        createdAt: getTodayLocal(),
      };
      return { ...prev, quotes: [newQuote, ...prev.quotes] };
    });
  };

  const updateQuoteStatus = (quoteId, status) => {
    setData((prev) => ({
      ...prev,
      quotes: prev.quotes.map((q) => (q.id === quoteId ? { ...q, status } : q)),
    }));
  };

  const deleteQuote = (quoteId) => {
    setData((prev) => ({
      ...prev,
      quotes: prev.quotes.filter((q) => q.id !== quoteId),
    }));
  };

  const addActivity = (activity) => {
    const newActivity = {
      ...activity,
      id: generateId('act'),
      completed: false,
    };
    setData((prev) => ({
      ...prev,
      activities: [newActivity, ...prev.activities],
    }));
  };

  const toggleActivity = (activityId) => {
    setData((prev) => ({
      ...prev,
      activities: prev.activities.map((act) =>
        act.id === activityId ? { ...act, completed: !act.completed } : act
      ),
    }));
  };

  const deleteActivity = (activityId) => {
    setData((prev) => ({
      ...prev,
      activities: prev.activities.filter((act) => act.id !== activityId),
    }));
  };

  const resetDemoData = () => {
    const fresh = createInitialData();
    setData(fresh);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  };

  return (
    <SalesContext.Provider
      value={{
        leads: data.leads,
        opportunities: data.opportunities,
        quotes: data.quotes,
        activities: data.activities,
        addLead,
        deleteLead,
        addOpportunity,
        updateOpportunityStage,
        deleteOpportunity,
        addQuote,
        updateQuoteStatus,
        deleteQuote,
        addActivity,
        toggleActivity,
        deleteActivity,
        resetDemoData,
      }}
    >
      {children}
    </SalesContext.Provider>
  );
}

export function useSales() {
  const ctx = useContext(SalesContext);
  if (!ctx) {
    throw new Error('useSales debe utilizarse dentro de SalesProvider');
  }
  return ctx;
}