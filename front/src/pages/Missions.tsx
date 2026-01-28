import React, { useEffect, useState, FormEvent } from 'react';
import { api } from '../api/api.ts';
import MissionCard from '../components/MissionCard.tsx'; // Reusing MissionCard for display

interface Mission {
  id: string;
  titulo: string;
  descricao: string;
  recompensa: string;
  status?: 'PENDENTE' | 'ATIVA' | 'CONCLUIDA' | 'CANCELADA';
}

const Missions: React.FC = () => {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [newMissionTitle, setNewMissionTitle] = useState<string>('');
  const [newMissionDescription, setNewMissionDescription] = useState<string>('');
  const [newMissionReward, setNewMissionReward] = useState<string>('');
  const [creatingMission, setCreatingMission] = useState<boolean>(false);
  const [createError, setCreateError] = useState<string | null>(null);

  useEffect(() => {
    fetchMissions();
  }, []);

  const fetchMissions = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get<Mission[]>('/missions'); // Assuming GET /missions exists
      setMissions(response.data);
    } catch (err) {
      setError('Failed to fetch missions.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateMission = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newMissionTitle.trim() || !newMissionDescription.trim() || !newMissionReward.trim()) {
      setCreateError('Todos os campos (título, descrição, recompensa) são obrigatórios.');
      return;
    }

    try {
      setCreatingMission(true);
      setCreateError(null);
      const response = await api.post<Mission>('/missions', {
        titulo: newMissionTitle,
        descricao: newMissionDescription,
        recompensa: newMissionReward,
      });
      setMissions((prevMissions) => [...prevMissions, response.data]);
      setNewMissionTitle('');
      setNewMissionDescription('');
      setNewMissionReward('');
    } catch (err) {
      setCreateError('Falha ao criar missão.');
      console.error(err);
    } finally {
      setCreatingMission(false);
    }
  };

  if (loading) return <div>Carregando missões...</div>;
  if (error) return <div>Erro: {error}</div>;

  return (
    <div>
      <h1>Missões</h1>

      <form onSubmit={handleCreateMission}>
        <input
          type="text"
          placeholder="Título da Missão"
          value={newMissionTitle}
          onChange={(e) => setNewMissionTitle(e.target.value)}
          disabled={creatingMission}
        />
        <input
          type="text"
          placeholder="Descrição da Missão"
          value={newMissionDescription}
          onChange={(e) => setNewMissionDescription(e.target.value)}
          disabled={creatingMission}
        />
        <input
          type="text"
          placeholder="Recompensa da Missão"
          value={newMissionReward}
          onChange={(e) => setNewMissionReward(e.target.value)}
          disabled={creatingMission}
        />
        <button type="submit" disabled={creatingMission}>
          {creatingMission ? 'Criando...' : '➕ Criar Missão'}
        </button>
        {createError && <p style={{ color: 'red' }}>{createError}</p>}
      </form>

      <div className="mission-list">
        {missions.map((mission) => (
          <MissionCard key={mission.id} mission={mission} /> // MissionCard needs to be generic
        ))}
      </div>
    </div>
  );
};

export default Missions;
