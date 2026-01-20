import { BASE_API_URL } from '@/utils/constants';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

// Get schedules list
async function getPipelineSchedules(filters) {
  const qs = new URLSearchParams();
  if (filters.start_date) {
    qs.append('start_date', filters.start_date);
  }
  if (filters.end_date) {
    qs.append('end_date', filters.end_date);
  }
  const res = await axios.get(
    `${BASE_API_URL}/recruiter/opening-pipeline/schedules?${qs.toString()}`,
    {
      withCredentials: true,
    },
  );
  return res.data;
}

export const useGetPipelineSchedules = ({ enabled, filters }) => {
  return useQuery({
    queryKey: [
      'recruiter',
      'opening-pipeline',
      'schedules',
      filters.start_date,
      filters.end_date,
    ],
    queryFn: async () => {
      return getPipelineSchedules(filters);
    },
    enabled,
  });
};

async function getPipelineByOpeningId(openingId) {
  const res = await axios.get(
    `${BASE_API_URL}/recruiter/opening-pipeline/opening/${openingId}`,
    {
      withCredentials: true,
    },
  );

  return res.data;
}

export const useGetPipelineByOpeningId = ({ openingId, enabled }) => {
  return useQuery({
    queryKey: ['recruiter', 'opening-pipeline', 'opening', openingId],
    queryFn: async () => {
      return getPipelineByOpeningId(openingId);
    },
    // placeholderData: (prev) => prev,
    enabled,
  });
};

async function getOpeningPipelineCandidates(id, filters) {
  const qs = new URLSearchParams();
  // if (filters.labels && filters.labels.length > 0) {
  //   qs.append('labels', filters.labels.map((f) => f.id).join(','));
  // }
  // if (filters.groups && filters.groups.length > 0) {
  //   qs.append('groups', filters.groups.map((f) => f.id).join(','));
  // }
  const res = await axios.get(
    `${BASE_API_URL}/recruiter/opening-pipeline/${id}/candidates?${qs.toString()}`,
    {
      withCredentials: true,
    },
  );

  return res.data;
}

export const useGetOpeningPipelineCandidates = ({ id, filters, enabled }) => {
  return useQuery({
    queryKey: [
      'recruiter',
      'opening-pipeline',
      id,
      'candidates',
      // filters.labels.map((f) => f.id).join(','),
      // filters.groups.map((f) => f.id).join(','),
    ],
    queryFn: async () => {
      return getOpeningPipelineCandidates(id, filters);
    },
    // placeholderData: (prev) => prev,
    enabled,
  });
};

async function getOpeningPipelineGroups(id) {
  const res = await axios.get(
    `${BASE_API_URL}/recruiter/opening-pipeline/${id}/groups`,
    {
      withCredentials: true,
    },
  );

  return res.data;
}

export const useGetOpeningPipelineGroups = ({ id, enabled }) => {
  return useQuery({
    queryKey: ['recruiter', 'opening-pipeline', id, 'groups'],
    queryFn: async () => {
      return getOpeningPipelineGroups(id);
    },
    // placeholderData: (prev) => prev,
    enabled,
  });
};

async function getCandidateNotes(candidateId) {
  const res = await axios.get(
    `${BASE_API_URL}/recruiter/opening-pipeline/candidate/${candidateId}/notes`,
    {
      withCredentials: true,
    },
  );

  return res.data;
}

export const useGetCandidateNotes = ({ candidateId, pipelineId, enabled }) => {
  return useQuery({
    queryKey: [
      'recruiter',
      'opening-pipeline',
      pipelineId,
      'candidate',
      candidateId,
      'notes',
    ],
    queryFn: async () => {
      return getCandidateNotes(candidateId);
    },
    // placeholderData: (prev) => prev,
    enabled,
  });
};

async function getCandidateLogs(candidateId) {
  const res = await axios.get(
    `${BASE_API_URL}/recruiter/opening-pipeline/candidate/${candidateId}/logs`,
    {
      withCredentials: true,
    },
  );

  return res.data;
}

export const useGetCandidateLogs = ({ candidateId, pipelineId, enabled }) => {
  return useQuery({
    queryKey: [
      'recruiter',
      'opening-pipeline',
      pipelineId,
      'candidate',
      candidateId,
      'logs',
    ],
    queryFn: async () => {
      return getCandidateLogs(candidateId);
    },
    // placeholderData: (prev) => prev,
    enabled,
  });
};

async function getCandidateSchedules(candidateId) {
  const res = await axios.get(
    `${BASE_API_URL}/recruiter/opening-pipeline/candidate/${candidateId}/schedules`,
    {
      withCredentials: true,
    },
  );

  return res.data;
}

export const useGetCandidateSchedules = ({ candidateId, pipelineId, enabled }) => {
  return useQuery({
    queryKey: [
      'recruiter',
      'opening-pipeline',
      pipelineId,
      'candidate',
      candidateId,
      'schedules',
    ],
    queryFn: async () => {
      return getCandidateSchedules(candidateId);
    },
    // placeholderData: (prev) => prev,
    enabled,
  });
};

/** ======================== ACTIONS ======================== */

async function createOpeningPipeline(data) {
  const res = await axios.post(
    `${BASE_API_URL}/recruiter/opening-pipeline`,
    data,
    {
      withCredentials: true,
    },
  );

  return res.data;
}

export const useCreateOpeningPipeline = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      return createOpeningPipeline(data);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening', 'list'],
      });

      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline', 'opening', variables.id],
      });
    },
  });
};

async function finishOpeningPipeline(id) {
  const res = await axios.get(
    `${BASE_API_URL}/recruiter/opening-pipeline/${id}/finish`,
    {
      withCredentials: true,
    },
  );

  return res.data;
}

export const useFinishOpeningPipeline = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ pipelineId, openingId }) => {
      return finishOpeningPipeline(pipelineId, openingId);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening', 'list'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening', 'detail'],
      });

      queryClient.invalidateQueries({
        queryKey: [
          'recruiter',
          'opening-pipeline',
          'opening',
          variables.openingId,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline', variables.pipelineId],
      });
    },
  });
};

export const updateOpeningPipelineDates = async (id, startDate, endDate) => {
  const res = await axios.put(
    `${BASE_API_URL}/recruiter/opening-pipeline/${id}/dates`,
    { start_date: startDate, end_date: endDate },
    {
      withCredentials: true,
    },
  );

  return res.data;
};

export const useUpdateOpeningPipelineDates = (id, openingId) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ start_date, end_date }) => {
      return updateOpeningPipelineDates(id, start_date, end_date);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline', 'opening', openingId],
      });

      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline', id],
      });

      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening', 'list'],
      });

      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening', openingId],
      });
    },
  });
};

// Add Talents as candidates in pipeline, then refresh candidates list
async function addTalentsAsCandidatePipeline(id, talentIds) {
  const res = await axios.post(
    `${BASE_API_URL}/recruiter/opening-pipeline/${id}/candidate/add`,
    { talents: talentIds },
    {
      withCredentials: true,
    },
  );

  return res.data;
}

export const useAddTalentsAsCandidatePipeline = (id) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (talentIds) => {
      return addTalentsAsCandidatePipeline(id, talentIds);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline', id, 'candidates'],
      });
    },
  });
};

// Accept candidates, then refresh candidates list
async function acceptCandidatesPipeline(id, candidateIds) {
  const res = await axios.put(
    `${BASE_API_URL}/recruiter/opening-pipeline/${id}/candidate/accept`,
    { candidates: candidateIds },
    {
      withCredentials: true,
    },
  );

  return res.data;
}

export const useAcceptCandidatesPipeline = (id) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (candidateIds) => {
      return acceptCandidatesPipeline(id, candidateIds);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline', id, 'candidates'],
      });
      for (const candidateId of variables.candidateIds) {
        queryClient.invalidateQueries({
          queryKey: [
            'recruiter',
            'opening-pipeline',
            id,
            'candidate',
            candidateId,
            'logs',
          ],
        });
      }
    },
  });
};

// Reject candidates, then refresh candidates list
async function rejectCandidatesPipeline(id, candidateIds) {
  const res = await axios.put(
    `${BASE_API_URL}/recruiter/opening-pipeline/${id}/candidate/reject`,
    { candidates: candidateIds },
    {
      withCredentials: true,
    },
  );

  return res.data;
}

export const useRejectCandidatesPipeline = (id) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (candidateIds) => {
      return rejectCandidatesPipeline(id, candidateIds);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline', id, 'candidates'],
      });
      for (const candidateId of variables.candidateIds) {
        queryClient.invalidateQueries({
          queryKey: [
            'recruiter',
            'opening-pipeline',
            id,
            'candidate',
            candidateId,
            'logs',
          ],
        });
      }
    },
  });
};

// Change Candidate status, then refresh candidates list
async function updateCandidateStatus(id, candidateId, status) {
  const res = await axios.put(
    `${BASE_API_URL}/recruiter/opening-pipeline/${id}/candidate/${candidateId}/status`,
    { status },
    {
      withCredentials: true,
    },
  );

  return res.data;
}

export const useUpdateCandidateStatus = (id) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ candidateId, status }) => {
      return updateCandidateStatus(id, candidateId, status);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline', id, 'candidates'],
      });
      queryClient.invalidateQueries({
        queryKey: [
          'recruiter',
          'opening-pipeline',
          id,
          'candidate',
          variables.candidateId,
          'logs',
        ],
      });
      if (variables.status === 'rejected') {
        queryClient.invalidateQueries({
          queryKey: ['recruiter', 'opening', 'list'],
        });
      }
    },
  });
};

// update Candidate labels, then refresh candidates list and labels list
async function updateCandidateLabels(id, candidateId, labels) {
  const res = await axios.put(
    `${BASE_API_URL}/recruiter/opening-pipeline/${id}/candidate/${candidateId}/labels`,
    { labels },
    {
      withCredentials: true,
    },
  );

  return res.data;
}

export const useUpdateCandidateLabels = (id) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ candidateId, labels }) => {
      return updateCandidateLabels(id, candidateId, labels);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline', id, 'candidates'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'agency', 'labels'],
      });
    },
  });
};

// update Candidate groups, then refresh candidates list and groups list and talent groups list
async function updateCandidateGroups(id, candidateId, groups) {
  const res = await axios.put(
    `${BASE_API_URL}/recruiter/opening-pipeline/${id}/candidate/${candidateId}/groups`,
    { groups },
    {
      withCredentials: true,
    },
  );

  return res.data;
}

export const useUpdateCandidateGroups = (id) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ candidateId, groups }) => {
      return updateCandidateGroups(id, candidateId, groups);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline', id, 'candidates'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline', id, 'groups'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'talent-groups', 'list'],
      });
    },
  });
};

// Add Candidate note, then refresh candidates list
async function addCandidateNote(id, candidateId, note) {
  const res = await axios.post(
    `${BASE_API_URL}/recruiter/opening-pipeline/${id}/candidate/${candidateId}/note`,
    { ...note, file: undefined },
    {
      withCredentials: true,
    },
  );

  const data = res.data;
  const noteId = data.data;

  if (note.file && noteId) {
    const formData = new FormData();
    formData.append('files', note.file);

    await axios.post(
      `${BASE_API_URL}/recruiter/opening-pipeline/${id}/candidate/${candidateId}/note/${noteId}/file`,
      formData,
      {
        withCredentials: true,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );
  }

  return data;
}

export const useAddCandidateNote = (id) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ candidateId, note }) => {
      return addCandidateNote(id, candidateId, note);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline', id, 'candidates'],
      });

      queryClient.invalidateQueries({
        queryKey: [
          'recruiter',
          'opening-pipeline',
          id,
          'candidate',
          variables.candidateId,
          'notes',
        ],
      });
    },
  });
};

// Add Candidate schedule, then refresh candidates list and schedules list
async function addCandidateSchedule(id, candidateId, schedule) {
  const res = await axios.post(
    `${BASE_API_URL}/recruiter/opening-pipeline/${id}/candidate/${candidateId}/schedule`,
    schedule,
    {
      withCredentials: true,
    },
  );

  return res.data;
}

export const useAddCandidateSchedule = (id) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ candidateId, schedule }) => {
      return addCandidateSchedule(id, candidateId, schedule);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline', id, 'candidates'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline', 'schedules'],
      });
      queryClient.invalidateQueries({
        queryKey: [
          'recruiter',
          'opening-pipeline',
          id,
          'candidate',
          variables.candidateId,
          'schedules',
        ],
      });
    },
  });
};

// Cancel Candidate schedule, then refresh candidates list
async function cancelCandidateSchedule(id, candidateId, scheduleId) {
  const res = await axios.delete(
    `${BASE_API_URL}/recruiter/opening-pipeline/${id}/candidate/${candidateId}/schedule/${scheduleId}`,
    {
      withCredentials: true,
    },
  );

  return res.data;
}

export const useCancelCandidateSchedule = (id) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ candidateId, scheduleId }) => {
      return cancelCandidateSchedule(id, candidateId, scheduleId);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline', id, 'candidates'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline', 'schedules'],
      });
      queryClient.invalidateQueries({
        queryKey: [
          'recruiter',
          'opening-pipeline',
          id,
          'candidate',
          variables.candidateId,
          'schedules',
        ],
      });
    },
  });
};

// Finish Candidate schedule, then refresh candidates list
async function finishCandidateSchedule(id, candidateId, scheduleId) {
  const res = await axios.put(
    `${BASE_API_URL}/recruiter/opening-pipeline/${id}/candidate/${candidateId}/schedule/${scheduleId}`,
    { schedule: scheduleId },
    {
      withCredentials: true,
    },
  );

  return res.data;
}

export const useFinishCandidateSchedule = (id) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ candidateId, scheduleId }) => {
      return finishCandidateSchedule(id, candidateId, scheduleId);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline', id, 'candidates'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline', 'schedules'],
      });
      queryClient.invalidateQueries({
        queryKey: [
          'recruiter',
          'opening-pipeline',
          id,
          'candidate',
          variables.candidateId,
          'schedules',
        ],
      });
    },
  });
};
