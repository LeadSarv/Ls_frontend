import React from 'react';
import NewGenericSettingModal from './NewGenericSettingModal';
import AssignMenuAccessModal from './AssignMenuAccessModal';
import { UserRoleSetting } from '../../types';
import { handleApiResponse } from '../../lib/api.ts';

interface Item {
  id: string;
  name: string;
  description?: string;
  menuAccess?: string[];
}

interface ApiMethods {
  getAll?: () => Promise<Response>;
  getActive?: () => Promise<Response>;
  create?: (data: any) => Promise<Response>;
  update?: (id: number, data: any) => Promise<Response>;
  delete?: (id: number) => Promise<Response>;
}

interface AdminGenericSettingManagementProps {
  title: string;
  itemNoun: string;
  items: Item[];
  onUpdateItems: (updatedItems: Item[]) => void;
  onAddItem: (itemData: { name: string; description?: string }) => void;
  onUpdateMenuAccess?: (itemId: string, menus: string[]) => void;
  api?: ApiMethods;
  apiFieldMapping?: {
    id: string;
    name: string;
    description?: string;
    status?: string;
  };
}

const AdminGenericSettingManagement: React.FC<AdminGenericSettingManagementProps> = ({
  title,
  itemNoun,
  items,
  onUpdateItems,
  onAddItem,
  onUpdateMenuAccess,
  api,
  apiFieldMapping
}) => {
  const [showNewItemModal, setShowNewItemModal] = React.useState(false);
  const [showMenuAccessModal, setShowMenuAccessModal] = React.useState(false);
  const [selectedItem, setSelectedItem] = React.useState<Item | null>(null);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [apiItems, setApiItems] = React.useState<Item[]>([]);
  const [error, setError] = React.useState<string | null>(null);

  // Load data from API on mount if API is provided
  React.useEffect(() => {
    if (api && (api.getAll || api.getActive)) {
      loadDataFromApi();
    }
  }, [api]);

  const loadDataFromApi = async () => {
    if (!api || (!api.getAll && !api.getActive)) return;

    try {
      setLoading(true);
      setError(null);
      const response = api.getActive ? await api.getActive() : await api.getAll!();
      const data = await handleApiResponse(response);

      // Map API data to Item format
      const mappedItems = Array.isArray(data) ? data.map((item: any) => {
        const mapping = apiFieldMapping || { id: 'id', name: 'name', description: 'description', status: 'status' };
        return {
          id: String(item[mapping.id] || item.id),
          name: item[mapping.name] || item.name || 'Unnamed',
          description: mapping.description ? item[mapping.description] : (item.description || item.desc),
        };
      }) : [];

      setApiItems(mappedItems);
      console.log(`${title} loaded from API:`, mappedItems);
    } catch (err) {
      console.error(`Error loading ${title}:`, err);
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  // Use API items if available, otherwise use props items
  const displayItems = api ? apiItems : items;

  const filteredItems = React.useMemo(() => {
    if (!searchTerm) return displayItems;
    return displayItems.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [displayItems, searchTerm]);

  const handleDeleteItem = async (itemId: string) => {
    if (!window.confirm(`Are you sure you want to delete this ${itemNoun}? This action cannot be undone.`)) {
      return;
    }

    if (api && api.delete) {
      try {
        setLoading(true);
        await api.delete(parseInt(itemId));
        // Reload data after deletion
        await loadDataFromApi();
        alert(`${itemNoun} deleted successfully!`);
      } catch (err) {
        console.error(`Error deleting ${itemNoun}:`, err);
        alert(`Failed to delete ${itemNoun}: ${err instanceof Error ? err.message : 'Unknown error'}`);
      } finally {
        setLoading(false);
      }
    } else {
      // Fallback to local state update
      const updatedItems = items.filter(item => item.id !== itemId);
      onUpdateItems(updatedItems);
    }
  };

  const handleAddItem = async (itemData: { name: string; description?: string }) => {
    if (api && api.create) {
      try {
        setLoading(true);
        const mapping = apiFieldMapping || { id: 'id', name: 'name', description: 'description', status: 'status' };
        const apiData = {
          [mapping.name]: itemData.name,
          ...(mapping.description && itemData.description ? { [mapping.description]: itemData.description } : {}),
          ...(mapping.status ? { [mapping.status]: 1 } : {}), // Active by default
        };
        await api.create(apiData);
        setShowNewItemModal(false);
        // Reload data after creation
        await loadDataFromApi();
        alert(`${itemNoun} added successfully!`);
      } catch (err) {
        console.error(`Error adding ${itemNoun}:`, err);
        alert(`Failed to add ${itemNoun}: ${err instanceof Error ? err.message : 'Unknown error'}`);
      } finally {
        setLoading(false);
      }
    } else {
      // Fallback to local state update
      onAddItem(itemData);
      setShowNewItemModal(false);
    }
  };

  const handleOpenMenuAccessModal = (item: Item) => {
    setSelectedItem(item);
    setShowMenuAccessModal(true);
  };

  const handleSaveMenuAccess = (itemId: string, menus: string[]) => {
    if (onUpdateMenuAccess) {
      onUpdateMenuAccess(itemId, menus);
    }
    setShowMenuAccessModal(false);
  };

  return (
    <div className="p-4 bg-[var(--medium-bg)] rounded-lg shadow-md h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-[var(--text-primary)]">{title}</h3>
        <button
          onClick={() => setShowNewItemModal(true)}
          disabled={loading}
          className="px-4 py-2 rounded-md bg-[var(--primary-color)] text-white font-medium hover:bg-[#128c7e] transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <i className="fas fa-plus-circle"></i> Add New {itemNoun}
        </button>
      </div>

      {error && (
        <div className="mb-4 bg-red-500/20 border border-red-500/50 text-red-300 text-sm p-3 rounded-md">
          <i className="fas fa-exclamation-triangle mr-2"></i>
          {error}
        </div>
      )}

      {loading && displayItems.length === 0 && (
        <div className="mb-4 text-center text-[var(--text-secondary)]">
          <i className="fas fa-spinner fa-spin mr-2"></i>
          Loading...
        </div>
      )}

      <div className="mb-4">
        <div className="relative">
          <input
            type="text"
            placeholder={`Search by name or description...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-3 pl-10 rounded-md border border-[var(--light-bg)] bg-[var(--dark-bg)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--primary-color)]"
            aria-label={`Search ${itemNoun}s`}
            disabled={loading}
          />
          <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"></i>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-[var(--light-bg)]">
            <thead>
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">{itemNoun} Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Description</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--light-bg)]">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={3} className="text-center py-8 text-[var(--text-secondary)]">
                    {searchTerm ? `No ${itemNoun.toLowerCase()}s match your search.` : `No ${itemNoun.toLowerCase()}s defined yet.`}
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-[var(--dark-bg)] transition-colors">
                    <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-[var(--text-primary)]">{item.name}</td>
                    <td className="px-4 py-4 text-sm text-[var(--text-secondary)]">{item.description || 'N/A'}</td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        {itemNoun === 'User Role' && onUpdateMenuAccess && (
                          <button
                            onClick={() => handleOpenMenuAccessModal(item)}
                            className="text-sm px-3 py-1 rounded-md bg-purple-500 hover:bg-purple-600 text-white"
                          >
                            Menu Access
                          </button>
                        )}
                        <button
                          onClick={() => alert(`Edit functionality for ${item.name} coming soon!`)}
                          className="text-sm px-3 py-1 rounded-md bg-blue-500 hover:bg-blue-600 text-white"
                          aria-label={`Edit ${item.name}`}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="text-sm px-3 py-1 rounded-md bg-red-500 hover:bg-red-600 text-white"
                          aria-label={`Delete ${item.name}`}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <NewGenericSettingModal
        isOpen={showNewItemModal}
        onClose={() => setShowNewItemModal(false)}
        onAddItem={handleAddItem}
        title={`Add New ${itemNoun}`}
        itemNoun={itemNoun}
      />

      {itemNoun === 'User Role' && selectedItem && onUpdateMenuAccess && (
        <AssignMenuAccessModal
          isOpen={showMenuAccessModal}
          onClose={() => setShowMenuAccessModal(false)}
          role={selectedItem as UserRoleSetting}
          onSave={handleSaveMenuAccess}
        />
      )}
    </div>
  );
};

export default AdminGenericSettingManagement;