import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import Button from '../../components/common/Button';
import RequestCard from '../../components/employee-dashboard/wfh/RequestCard';
import RequestWFHModal from '../../components/employee-dashboard/wfh/RequestWFHModal';
import { wfhApi } from '../../store/employee-dashboard/wfh/wfh.api';
import type { WfhRequest, WFHModalOutput } from '../../store/employee-dashboard/wfh/wfh.type';

export default function WFHRequests() {
  const [isWFHModalOpen, setIsWFHModalOpen] = useState(false);
  const [requests, setRequests] = useState<WfhRequest[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch WFH requests from API
  const fetchRequests = async () => {
    setLoading(true);
    try {
      const data = await wfhApi.listMyRequests();
      setRequests(data);
    } catch (error) {
      console.error('Failed to fetch WFH requests:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleSubmit = async (data: WFHModalOutput) => {
    try {
      if (data.endDate === data.startDate) {
        await wfhApi.create(data);
      } else {

        let current = new Date(data.startDate!);
        const end = new Date(data.endDate!);
        while (current <= end) {
          const dayStr = current.toISOString().split('T')[0];
          const dayRequest: WFHModalOutput = {
            startDate: dayStr,
            endDate: dayStr,
            reason: data.reason,
            type: data.type || 'FULL_DAY',
          };
          await wfhApi.create(dayRequest);
          current.setDate(current.getDate() + 1);
        }
      }
      await fetchRequests(); // refresh list
    } catch (error) {
      console.error('Failed to submit WFH request:', error);
    }


  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Work From Home Requests</h2>
          <p className="text-sm text-gray-600">{requests.length} total requests</p>
        </div>
        <Button variant="dark" onClick={() => setIsWFHModalOpen(true)}>
          <Plus className="w-4 h-4" /> Request WFH
        </Button>
      </div>

      {loading && <p className="text-gray-500">Loading...</p>}

      {!loading && requests.length === 0 && (
        <div className="bg-white rounded-2xl p-12 text-center">
          <p className="text-gray-500">No WFH requests found</p>
        </div>
      )}

      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-8 text-gray-500">Loading...</div>
        ) : Array.isArray(requests) && requests.length > 0 ? (
          requests.map((request) => (
            <RequestCard key={request.id} request={request} />
          ))
        ) : (
          <div className="text-center py-12 text-gray-500">
            {requests === null || requests === undefined
              ? "Failed to load requests"
              : "No requests found"}
          </div>
        )}
      </div>

      <RequestWFHModal
        isOpen={isWFHModalOpen}
        onClose={() => setIsWFHModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}