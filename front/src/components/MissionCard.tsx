import React from 'react';

// Interface for the detailed mission information (matching MissionDetails from PlayerMissions.tsx)
interface MissionDetails {
  id: number;
  titulo: string;
  descricao: string;
  recompensa: string;
  status: 'PENDENTE' | 'ATIVA' | 'CONCLUIDA' | 'CANCELADA';
}

interface MissionCardProps {
  mission: MissionDetails; // This is the nested mission details
  assignedMissionStatus: 'NAO_INICIADA' | 'ATIVA' | 'CONCLUIDA' | 'CANCELADA'; // Status from the assigned mission
  onStart?: () => void;
  onComplete?: () => void;
}

const MissionCard: React.FC<MissionCardProps> = ({ mission, assignedMissionStatus, onStart, onComplete }) => {
  return (
    <div className="mission-card">
      <h3>{mission.titulo}</h3>
      <p>Descrição: {mission.descricao}</p>
      <p>Recompensa: {mission.recompensa}</p>
      <p>Status da Atribuição: {assignedMissionStatus}</p>
      <div className="mission-actions">
        {assignedMissionStatus === 'NAO_INICIADA' && onStart && (
          <button className="start-button" onClick={onStart}>▶️ Iniciar</button>
        )}
        {assignedMissionStatus === 'ATIVA' && onComplete && (
          <button className="complete-button" onClick={onComplete}>✅ Completar</button>
        )}
      </div>
    </div>
  );
};

export default MissionCard;
