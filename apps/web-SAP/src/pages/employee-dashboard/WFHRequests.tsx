import { useState } from 'react';

import { Plus } from 'lucide-react';
import { wfhRequests } from '../../components/employee-dashboard/data/wfhData';
import Button from '../../components/common/Button';
import RequestCard from '../../components/employee-dashboard/wfh/RequestCard';
import RequestWFHModal from '../../components/employee-dashboard/wfh/RequestWFHModal';

export default function WFHRequests() {
  const [isWFHModalOpen, setIsWFHModalOpen] = useState(false);
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Work From Home Requests</h2>
          <p className="text-sm text-gray-600">{wfhRequests.length} total requests</p>
        </div>
        <Button variant="dark" onClick={() => setIsWFHModalOpen(true)}>
          <Plus className="w-4 h-4" />
          Request WFH
        </Button>
      </div>

      <div className="space-y-4">
        {wfhRequests.map((request) => (
          <RequestCard key={request.id} request={request} />
        ))}
      </div>

      {wfhRequests.length === 0 && (
        <div className="bg-white rounded-2xl p-12 text-center">
          <p className="text-gray-500">No WFH requests found</p>
        </div>
      )}

      <RequestWFHModal
      isOpen={isWFHModalOpen}
      onClose={() => setIsWFHModalOpen(false)}
      onSubmit={(data) => {
        console.log('WFH Request:', data);
      }}
    />
    </div>
  );
}