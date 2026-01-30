import { useState } from "react";
import { Plus } from "lucide-react";
import Button from "../../components/common/Button";
import RequestCard from "../../components/employee-dashboard/wfh/RequestCard";
import RequestWFHModal from "../../components/employee-dashboard/wfh/RequestWFHModal";
import type { WFHModalOutput } from "../../store/employee-dashboard/wfh/wfh.type";
import toast from "react-hot-toast";
import { useMyWfhRequests, useCreateWfh } from "../../store/employee-dashboard/wfh/wfh.store";

export default function WFHRequests() {
  const [isWFHModalOpen, setIsWFHModalOpen] = useState(false);

  const { data: requests = [], isLoading } = useMyWfhRequests();
  const createWfh = useCreateWfh();

  const handleSubmit = async (data: WFHModalOutput) => {
    const start = data.startDate!;
    const end = data.endDate ?? data.startDate!;

    const alreadyExists = requests.some((r) => {
      const rStart = r.startDate!;
      const rEnd = r.endDate ?? r.startDate!;
      return (
        new Date(start) <= new Date(rEnd) &&
        new Date(end) >= new Date(rStart)
      );
    });

    if (alreadyExists) {
      toast("WFH request already exists for selected date(s)");
      return;
    }

    try {
      await createWfh.mutateAsync({
        ...data,
        endDate: data.endDate ?? data.startDate,
      });
      setIsWFHModalOpen(false);
    } catch (err: any) {
      toast(err?.response?.data?.message ?? "Backend rejected request");
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Work From Home Requests</h2>
          <p className="text-sm text-gray-600">
            {requests.length} total requests
          </p>
        </div>
        <Button variant="dark" onClick={() => setIsWFHModalOpen(true)}>
          <Plus className="w-4 h-4" /> Request WFH
        </Button>
      </div>

      {isLoading && <p>Loading...</p>}

      {!isLoading && requests.length === 0 && (
        <div className="bg-white rounded-2xl p-12 text-center">
          No WFH requests found
        </div>
      )}

      <div className="space-y-4">
        {requests.map((req) => (
          <RequestCard key={req.id} request={req} />
        ))}
      </div>

      <RequestWFHModal
        isOpen={isWFHModalOpen}
        onClose={() => setIsWFHModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
