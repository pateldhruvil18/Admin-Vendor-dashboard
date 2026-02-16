import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { vendorService } from "../../api/vendorService";

interface Props {
  vendorId: string;
}

export default function NotesSection({ vendorId }: Props) {
  const [note, setNote] = useState("");
  const queryClient = useQueryClient();

  /* ================= FETCH NOTES ================= */
  const { data: notes = [], isLoading } = useQuery({
    queryKey: ["notes", vendorId],
    queryFn: () => vendorService.getNotes(vendorId),
  });

  /* ================= ADD NOTE ================= */
  const mutation = useMutation({
    mutationFn: (message: string) =>
      vendorService.addNote(vendorId, message),

    onSuccess: () => {
      setNote("");

      // Better than refetch()
      queryClient.invalidateQueries({
        queryKey: ["notes", vendorId],
      });
    },
  });

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800">
          Admin Notes
        </h3>

        <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-1 rounded-full">
          {notes.length} Notes
        </span>
      </div>

      {/* Notes List */}
      <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
        {isLoading && (
          <div className="text-sm text-gray-500 animate-pulse">
            Loading notes...
          </div>
        )}

        {!isLoading && notes.length === 0 && (
          <div className="text-sm text-gray-400 text-center py-6 border border-dashed rounded-lg">
            No notes added yet
          </div>
        )}

        {notes.map((n: any) => (
          <div
            key={n.id}
            className="bg-gray-50 border border-gray-100 rounded-xl p-3 hover:shadow-sm transition"
          >
            <p className="text-sm text-gray-700">
              {n.message}
            </p>

            <div className="text-xs text-gray-400 mt-2">
              {new Date(n.date).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>

      {/* Add Note Section */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Write a note..."
          className="flex-1 border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
        />

        <button
          disabled={!note.trim() || mutation.isPending}
          onClick={() => mutation.mutate(note)}
          className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg shadow-sm transition"
        >
          {mutation.isPending ? "Adding..." : "Add"}
        </button>
      </div>

    </div>
  );
}