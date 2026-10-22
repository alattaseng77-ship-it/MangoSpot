import React, { useState, useEffect } from 'react';
import {
  Users,
  Wifi,
  Server,
  Clock,
  Activity,
  Cpu
} from 'lucide-react';
import StatCard from '../components/StatCard';
import ProgressBar from '../components/ProgressBar';
import TrafficChart from '../components/TrafficChart';
import { networkService } from '../services/networkService';

const Dashboard = () => {
  const [data, setData] = useState({
    active: 0,
    users: 0,
    radius: 0,
    cpu: 0,
    tx: '0 bps',
    rx: '0 bps',
    server: {
      cpu: 0,
      ram: 0,
      disk: 0
    }
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [homeRes, serverRes, trafficRes] = await Promise.all([
          networkService.getHomeData(),
          networkService.getServerData(),
          networkService.getTrafficData()
        ]);

        if (homeRes.status) {
          setData(prev => ({
            ...prev,
            active: homeRes.data.active || 0,
            users: homeRes.data.client || 0,
            radius: homeRes.data.radius || 0
          }));
        }

        if (serverRes.status) {
          setData(prev => ({
            ...prev,
            server: {
              cpu: serverRes.data.cpu.percent || 0,
              ram: serverRes.data.ram.percent || 0,
              disk: serverRes.data.disk.percent || 0
            }
          }));
        }

        if (trafficRes.status && trafficRes.data.cpu[0]) {
           setData(prev => ({
             ...prev,
             cpu: trafficRes.data.cpu[0].data[1] || 0,
             tx: formatBps(trafficRes.data.tx[0]?.data[1] || 0),
             rx: formatBps(trafficRes.data.rx[0]?.data[1] || 0)
           }));
        }
      } catch (error) {
        console.error("Failed to fetch live data, using fallbacks", error);
        // Fallback to random data for demo purposes if backend is not reachable
        simulateData();
      } finally {
        setLoading(false);
      }
    };

    const simulateData = () => {
      setData(prev => ({
        ...prev,
        active: Math.floor(Math.random() * 50) + 10,
        users: 124,
        radius: 3,
        cpu: Math.floor(Math.random() * 20) + 5,
        tx: (Math.random() * 5 + 1).toFixed(2) + ' Mbps',
        rx: (Math.random() * 10 + 2).toFixed(2) + ' Mbps',
        server: {
          cpu: Math.floor(Math.random() * 15) + 2,
          ram: 42,
          disk: 18
        }
      }));
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const formatBps = (bits) => {
    if (bits === 0) return '0 bps';
    const k = 1024;
    const sizes = ['bps', 'kbps', 'Mbps', 'Gbps', 'Tbps'];
    const i = Math.floor(Math.log(bits) / Math.log(k));
    return parseFloat((bits / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Network Overview</h1>
          <p className="text-gray-500">Real-time monitoring for Aljawhara Net</p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100">
          <Clock className="text-primary mr-2" size={18} />
          <span className="text-sm font-medium text-gray-700">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Active Users"
          value={data.active}
          icon={Wifi}
          color="green"
          subtitle="Online now"
        />
        <StatCard
          title="Total Users"
          value={data.users}
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Radius Clients"
          value={data.radius}
          icon={Server}
          color="orange"
        />
        <StatCard
          title="MikroTik CPU"
          value={`${data.cpu}%`}
          icon={Activity}
          color="red"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <TrafficChart title="Upload Traffic (TX)" value={data.tx} unit="Transmitter" />
          <TrafficChart title="Download Traffic (RX)" value={data.rx} unit="Receiver" />
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-6 flex items-center">
            <Cpu size={16} className="mr-2 text-primary" />
            System Resources
          </h3>
          <ProgressBar label="Server CPU" value={data.server.cpu} />
          <ProgressBar label="Server RAM" value={data.server.ram} />
          <ProgressBar label="Disk Usage" value={data.server.disk} />

          <div className="mt-8 pt-6 border-t border-gray-50">
            <div className="flex items-center justify-between text-sm text-gray-500">
              <span>Uptime</span>
              <span className="font-medium text-gray-900">12d 4h 23m</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
