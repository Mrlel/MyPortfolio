import { useEffect, useState } from 'react';
import { experienceService } from '../services/experienceService';
import { formationService } from '../services/formationService';

const Experience = () => {
  const [experiences, setExperiences] = useState([]);
  const [formations, setFormations] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [expResponse, formResponse] = await Promise.all([
          experienceService.getAllExperiences(),
          formationService.getAllFormations()
        ]);
        setExperiences(expResponse.data);
        setFormations(formResponse.data);
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
      }
    };
    fetchData();
  }, []);

  const formatDate = (date) => {
    if (!date) return 'Présent';
    return new Date(date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long' });
  };

  return (
    <section id="parcours" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Mon Parcours</h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Expériences */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">Expériences Professionnelles</h3>
            {experiences.length === 0 ? (
              <p className="text-gray-500">Aucune expérience à afficher.</p>
            ) : (
              <div className="space-y-6">
                {experiences.map((exp) => (
                <div key={exp.id} className="border-l-4 border-blue-600 pl-4">
                  <h4 className="text-xl font-bold text-gray-900">{exp.poste}</h4>
                  <p className="text-blue-600 font-medium">{exp.entreprise}</p>
                  <p className="text-gray-500 text-sm mb-2">
                    {formatDate(exp.date_debut)} - {formatDate(exp.date_fin)}
                  </p>
                  <p className="text-gray-700">{exp.description}</p>
                </div>
              ))}
              </div>
            )}
          </div>

          {/* Formations */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">Formations</h3>
            {formations.length === 0 ? (
              <p className="text-gray-500">Aucune formation à afficher.</p>
            ) : (
              <div className="space-y-6">
                {formations.map((form) => (
                <div key={form.id} className="border-l-4 border-green-600 pl-4">
                  <h4 className="text-xl font-bold text-gray-900">{form.diplome}</h4>
                  <p className="text-green-600 font-medium">{form.etablissement}</p>
                  <p className="text-gray-500 text-sm">
                    {formatDate(form.date_debut)} - {formatDate(form.date_fin)}
                  </p>
                </div>
              ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
