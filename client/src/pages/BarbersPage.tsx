import { useState } from "react";
import type { FormEvent } from "react";
import {
  useBarbersQuery,
  useCreateBarberMutation,
  useCreateSpecialtyMutation,
  useDeleteSpecialtyMutation,
  useSpecialtiesQuery,
  useUpdateBarberMutation,
  useUpdateSpecialtyMutation,
} from "../features/barbers/hooks";
import { BarbersTable } from "../features/barbers/components/BarbersTable";
import { SpecialtiesList } from "../features/barbers/components/SpecialtiesList";
import { CreateBarberModal } from "../features/barbers/components/modals/CreateBarberModal";
import { EditBarberModal } from "../features/barbers/components/modals/EditBarberModal";
import { CreateSpecialtyModal } from "../features/barbers/components/modals/CreateSpecialtyModal";
import { EditSpecialtyModal } from "../features/barbers/components/modals/EditSpecialtyModal";
import type { Barber, Specialty } from "../features/barbers/types";

const toInputDate = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  return date.toISOString().slice(0, 10);
};

export const BarbersPage = () => {
  const [activeTab, setActiveTab] = useState<"barbers" | "specialties">(
    "barbers",
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSpecialtyModalOpen, setIsSpecialtyModalOpen] = useState(false);
  const [isEditSpecialtyModalOpen, setIsEditSpecialtyModalOpen] =
    useState(false);
  const [name, setName] = useState("");
  const [age, setAge] = useState(18);
  const [hireDate, setHireDate] = useState("");
  const [specialtyName, setSpecialtyName] = useState("");
  const [editingSpecialtyId, setEditingSpecialtyId] = useState<string | null>(
    null,
  );
  const [editSpecialtyName, setEditSpecialtyName] = useState("");
  const [editingBarberId, setEditingBarberId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState(18);
  const [editHireDate, setEditHireDate] = useState("");
  const [selectedSpecialtyIds, setSelectedSpecialtyIds] = useState<string[]>(
    [],
  );

  const { data: barbers, isLoading, isError, error } = useBarbersQuery();

  const { data: specialties, isLoading: isLoadingSpecialties } =
    useSpecialtiesQuery();

  const createMutation = useCreateBarberMutation({
    onSuccess: async () => {
      setIsModalOpen(false);
      setName("");
      setAge(18);
      setHireDate("");
    },
  });

  const updateMutation = useUpdateBarberMutation({
    onSuccess: async () => {
      setIsEditModalOpen(false);
      setEditingBarberId(null);
      setEditName("");
      setEditAge(18);
      setEditHireDate("");
      setSelectedSpecialtyIds([]);
    },
  });

  const createSpecialtyMutation = useCreateSpecialtyMutation({
    onSuccess: async () => {
      setIsSpecialtyModalOpen(false);
      setSpecialtyName("");
    },
  });

  const deleteSpecialtyMutation = useDeleteSpecialtyMutation();

  const updateSpecialtyMutation = useUpdateSpecialtyMutation({
    onSuccess: async () => {
      setIsEditSpecialtyModalOpen(false);
      setEditingSpecialtyId(null);
      setEditSpecialtyName("");
    },
  });

  const handleCreateBarber = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    createMutation.mutate({
      name,
      age,
      hireDate,
    });
  };

  const handleOpenEditModal = (barber: Barber) => {
    setEditingBarberId(barber.id);
    setEditName(barber.name);
    setEditAge(barber.age);
    setEditHireDate(toInputDate(barber.hireDate));
    setSelectedSpecialtyIds((barber.specialties ?? []).map((item) => item.id));
    setIsEditModalOpen(true);
  };

  const handleToggleSpecialty = (specialtyId: string) => {
    setSelectedSpecialtyIds((current) =>
      current.includes(specialtyId)
        ? current.filter((id) => id !== specialtyId)
        : [...current, specialtyId],
    );
  };

  const handleSelectAllSpecialties = () => {
    setSelectedSpecialtyIds((specialties ?? []).map((item) => item.id));
  };

  const handleClearSpecialties = () => {
    setSelectedSpecialtyIds([]);
  };

  const handleUpdateBarber = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!editingBarberId) {
      return;
    }

    updateMutation.mutate({
      id: editingBarberId,
      name: editName,
      age: editAge,
      hireDate: editHireDate,
      specialtyIds: selectedSpecialtyIds,
    });
  };

  const handleCreateSpecialty = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    createSpecialtyMutation.mutate({
      name: specialtyName,
    });
  };

  const handleDeleteSpecialty = (specialtyId: string) => {
    deleteSpecialtyMutation.mutate({ id: specialtyId });
  };

  const handleOpenEditSpecialtyModal = (specialty: Specialty) => {
    setEditingSpecialtyId(specialty.id);
    setEditSpecialtyName(specialty.name);
    setIsEditSpecialtyModalOpen(true);
  };

  const handleUpdateSpecialty = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!editingSpecialtyId) {
      return;
    }

    updateSpecialtyMutation.mutate({
      id: editingSpecialtyId,
      name: editSpecialtyName,
    });
  };

  return (
    <section>
      <div className="mb-4 flex gap-2 border-b border-slate-200">
        <button
          type="button"
          onClick={() => setActiveTab("barbers")}
          className={`rounded-t-md px-4 py-2 text-sm font-medium ${
            activeTab === "barbers"
              ? "bg-white text-slate-900 border-x border-t border-slate-200"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Barbeiros
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("specialties")}
          className={`rounded-t-md px-4 py-2 text-sm font-medium ${
            activeTab === "specialties"
              ? "bg-white text-slate-900 border-x border-t border-slate-200"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Especialidades
        </button>
      </div>

      {activeTab === "barbers" ? (
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">
              Gerenciar barbeiros
            </h1>
            <p className="text-sm text-slate-600">
              Lista de barbeiros cadastrados no sistema.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700"
          >
            Novo barbeiro
          </button>
        </div>
      ) : (
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">
              Especialidades
            </h1>
            <p className="text-sm text-slate-600">
              Lista de especialidades disponíveis para os barbeiros.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsSpecialtyModalOpen(true)}
            className="rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700"
          >
            Nova especialidade
          </button>
        </div>
      )}

      {activeTab === "barbers" ? (
        <BarbersTable
          barbers={barbers}
          isLoading={isLoading}
          isError={isError}
          error={error}
          onEdit={handleOpenEditModal}
        />
      ) : null}

      {activeTab === "specialties" ? (
        <SpecialtiesList
          specialties={specialties}
          isLoading={isLoadingSpecialties}
          isDeleting={deleteSpecialtyMutation.isPending}
          isUpdating={updateSpecialtyMutation.isPending}
          onEdit={handleOpenEditSpecialtyModal}
          onDelete={handleDeleteSpecialty}
        />
      ) : null}

      <CreateBarberModal
        isOpen={isModalOpen}
        name={name}
        age={age}
        hireDate={hireDate}
        isPending={createMutation.isPending}
        isError={createMutation.isError}
        error={createMutation.error}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateBarber}
        onNameChange={setName}
        onAgeChange={setAge}
        onHireDateChange={setHireDate}
      />

      <EditBarberModal
        isOpen={isEditModalOpen}
        name={editName}
        age={editAge}
        hireDate={editHireDate}
        selectedSpecialtyIds={selectedSpecialtyIds}
        specialties={specialties}
        isLoadingSpecialties={isLoadingSpecialties}
        isPending={updateMutation.isPending}
        isError={updateMutation.isError}
        error={updateMutation.error}
        onClose={() => setIsEditModalOpen(false)}
        onSubmit={handleUpdateBarber}
        onNameChange={setEditName}
        onAgeChange={setEditAge}
        onHireDateChange={setEditHireDate}
        onToggleSpecialty={handleToggleSpecialty}
        onSelectAllSpecialties={handleSelectAllSpecialties}
        onClearSpecialties={handleClearSpecialties}
      />

      <CreateSpecialtyModal
        isOpen={isSpecialtyModalOpen}
        name={specialtyName}
        isPending={createSpecialtyMutation.isPending}
        isError={createSpecialtyMutation.isError}
        error={createSpecialtyMutation.error}
        onClose={() => setIsSpecialtyModalOpen(false)}
        onSubmit={handleCreateSpecialty}
        onNameChange={setSpecialtyName}
      />

      <EditSpecialtyModal
        isOpen={isEditSpecialtyModalOpen}
        name={editSpecialtyName}
        isPending={updateSpecialtyMutation.isPending}
        isError={updateSpecialtyMutation.isError}
        error={updateSpecialtyMutation.error}
        onClose={() => setIsEditSpecialtyModalOpen(false)}
        onSubmit={handleUpdateSpecialty}
        onNameChange={setEditSpecialtyName}
      />
    </section>
  );
};
