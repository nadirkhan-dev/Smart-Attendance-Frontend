import { AlertTriangle, Trash2 } from 'lucide-react';
import Button from '../../common/Button';

export default function DangerZone() {
  return (
    <div className="mt-8 p-6 bg-red-50 border border-red-200 rounded-2xl">
      <div className="flex items-start gap-3 mb-6">
        <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
        <div>
          <h3 className="text-lg font-semibold text-red-900">Danger Zone</h3>
          <p className="text-sm text-red-700">Irreversible actions—proceed with caution</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200">
          <div>
            <h4 className="font-medium text-gray-900">Rotate API Keys</h4>
            <p className="text-sm text-gray-600">Invalidate all existing API keys and generate new ones</p>
          </div>
          <Button variant="outline" className="border-red-300 !text-red-600 hover:bg-red-50">
            Rotate Keys
          </Button>
        </div>

        <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200">
          <div>
            <h4 className="font-medium text-gray-900">Delete Workspace</h4>
            <p className="text-sm text-gray-600">Permanently delete all data and cancel subscription</p>
          </div>
          <Button variant="secondary" className="border-red-300 text-white hover:bg-red-50 !bg-red-600">
            <Trash2 className="w-4 h-4" />
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}