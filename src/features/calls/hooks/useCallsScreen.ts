import { useCallback, useMemo, useState } from 'react';
import { MOCK_CALLS } from '../data/mockCalls';
import type { CallFilter, CallRecord } from '../types/calls.types';

export const useCallsScreen = () => {
  const [calls, setCalls] = useState<CallRecord[]>(MOCK_CALLS);
  const [filter, setFilter] = useState<CallFilter>('all');
  const [isEditing, setIsEditing] = useState(false);

  const filteredCalls = useMemo(() => {
    if (filter === 'missed') {
      return calls.filter(call => call.type === 'missed');
    }

    return calls;
  }, [calls, filter]);

  const hasCalls = calls.length > 0;

  const toggleEdit = useCallback(() => {
    setIsEditing(current => !current);
  }, []);

  const changeFilter = useCallback((nextFilter: CallFilter) => {
    setFilter(nextFilter);
  }, []);

  const deleteCall = useCallback((callId: string) => {
    setCalls(current => current.filter(call => call.id !== callId));
  }, []);

  const clearAllCalls = useCallback(() => {
    setCalls([]);
    setIsEditing(false);
  }, []);

  return {
    filteredCalls,
    filter,
    isEditing,
    hasCalls,
    toggleEdit,
    changeFilter,
    deleteCall,
    clearAllCalls,
  };
};
