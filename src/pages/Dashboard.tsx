import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Dashboard: React.FC = () => {
  const projectData = [
    { name: 'Jan', projets: 12, taches: 45 },
    { name: 'Fev', projets: 19, taches: 62 },
    { name: 'Mar', projets: 15, taches: 55 },
    { name: 'Avr', projets: 22, taches: 78 },
    { name: 'Mai', projets: 28, taches: 92 },
    { name: 'Juin', projets: 35, taches: 110 },
  ];

  const taskDistribution = [
    { name: 'En cours', value: 45, color: '#007BFF' },
    { name: 'Terminees', value: 32, color: '#4CAF50' },
    { name: 'En attente', value: 18, color: '#FF6600' },
    { name: 'Bloquees', value: 5, color: '#E60023' },
  ];

  const recentProjects = [
    { name: 'Refonte Site Web', progress: 78, status: 'En cours', team: 5 },
    { name: 'Application Mobile', progress: 45, status: 'En cours', team: 8 },
    { name: 'Migration Cloud', progress: 92, status: 'Finalisation', team: 3 },
    { name: 'Campagne Marketing', progress: 30, status: 'Demarrage', team: 6 },
  ];

  const statsCards = [
    { title: 'Projets Actifs', value: '28', change: '+12%', icon: '??', color: 'from-blue-500 to-purple-600' },
    { title: 'Taches Completees', value: '156', change: '+8%', icon: '?', color: 'from-green-500 to-teal-600' },
    { title: 'Membres Equipe', value: '42', change: '+5%', icon: '??', color: 'from-orange-500 to-pink-600' },
    { title: 'Messages', value: '2.4k', change: '+23%', icon: '??', color: 'from-cyan-500 to-blue-600' },
  ];

  const upcomingEvents = [
    { title: 'Reunion Equipe Design', time: '10:00', date: 'Aujourd\'hui' },
    { title: 'Revue de Sprint', time: '14:30', date: 'Aujourd\'hui' },
    { title: 'Presentation Client', time: '11:00', date: 'Demain' },
    { title: 'Formation React', time: '15:00', date: 'Vendredi' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-20 sm:pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-2">
            Tableau de bord
          </h1>
          <p className="text-gray-600 text-lg">Bienvenue sur votre espace de coordination</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          {statsCards.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 shadow-lg text-white relative overflow-hidden`}
            >
              <div className="absolute top-0 right-0 text-6xl opacity-20">{stat.icon}</div>
              <div className="relative z-10">
                <p className="text-sm opacity-90 mb-1">{stat.title}</p>
                <p className="text-3xl sm:text-4xl font-bold mb-2">{stat.value}</p>
                <p className="text-sm opacity-90">{stat.change} ce mois</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2 bg-white rounded-2xl p-4 sm:p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4">Activite des Projets</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={projectData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: '8px' }}
                />
                <Legend />
                <Line type="monotone" dataKey="projets" stroke="#007BFF" strokeWidth={3} dot={{ fill: '#007BFF', r: 5 }} />
                <Line type="monotone" dataKey="taches" stroke="#7B1FA2" strokeWidth={3} dot={{ fill: '#7B1FA2', r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4">Repartition des Taches</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={taskDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {taskDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2 bg-white rounded-2xl p-4 sm:p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4">Projets Recents</h3>
            <div className="space-y-4">
              {recentProjects.map((project, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl"
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2">
                    <h4 className="font-semibold text-gray-800 mb-1 sm:mb-0">{project.name}</h4>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-600">{project.team} membres</span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                        {project.status}
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                    />
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{project.progress}% complete</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4">Evenements a Venir</h3>
            <div className="space-y-3">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={index}
                  whileHover={{ x: 5 }}
                  className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border-l-4 border-blue-500"
                >
                  <h4 className="font-semibold text-gray-800 text-sm mb-1">{event.title}</h4>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>?? {event.time}</span>
                    <span>?? {event.date}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-6 sm:p-8 text-white shadow-lg"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="text-2xl font-bold mb-2">Boostez votre productivite</h3>
              <p className="text-blue-100">Decouvrez nos nouvelles fonctionnalites de collaboration</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-white text-blue-600 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              En savoir plus
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
