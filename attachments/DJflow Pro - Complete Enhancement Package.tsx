<div className="mt-6 flex gap-4">
                <button className="flex-1 p-3 bg-pink-600 hover:bg-pink-700 text-white rounded-lg font-semibold transition-colors">
                  Start Live Stream
                </button>
                <button className="flex-1 p-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-colors">
                  Share Story
                </button>
              </div>
            </div>
          </div>
        );

      case 'dataset':
        return (
          <div className="space-y-6">
            {/* ML Dataset Header */}
            <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
                    <Database className="text-blue-400" size={28} />
                    ML Dataset Builder
                  </h2>
                  <p className="text-gray-400">Generate comprehensive training data for AI music recommendation models</p>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-3xl font-bold text-green-400">{mlDatasetSize.toLocaleString()}</div>
                    <div className="text-sm text-gray-400">Dataset Entries</div>
                  </div>
                  <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${
                    isCollectingData ? 'bg-green-900 text-green-400' : 'bg-gray-700 text-gray-400'
                  }`}>
                    <div className={`w-2 h-2 rounded-full ${isCollectingData ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`}></div>
                    <span className="text-sm font-semibold">
                      {isCollectingData ? 'COLLECTING' : 'PAUSED'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Data Collection Status */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-gray-800 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-blue-400">{audioEnabled ? 'LIVE' : 'SIM'}</div>
                <div className="text-sm text-gray-400">Audio Source</div>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-purple-400">64+</div>
                <div className="text-sm text-gray-400">Parameters</div>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-orange-400">
                  {isCollectingData ? Math.floor((Date.now() % 10000) / 1000) : '0'}
                </div>
                <div className="text-sm text-gray-400">Samples/sec</div>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-green-400">
                  {audioEnabled && realAudioData ? (realAudioData.signalQuality * 100).toFixed(0) : '0'}%
                </div>
                <div className="text-sm text-gray-400">Data Quality</div>
              </div>
            </div>

            {/* Real-time Features Preview */}
            {audioEnabled && realAudioData && (
              <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-green-500/30">
                <h3 className="text-lg font-semibold mb-4 text-green-400">🎤 Live Audio Features (ML Training Data)</h3>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-gray-800 p-3 rounded-lg">
                    <div className="text-sm text-gray-400">Tempo</div>
                    <div className="text-lg font-bold text-blue-400">{realAudioData.bpm} BPM</div>
                  </div>
                  <div className="bg-gray-800 p-3 rounded-lg">
                    <div className="text-sm text-gray-400">Energy</div>
                    <div className="text-lg font-bold text-green-400">{realAudioData.energy}</div>
                  </div>
                  <div className="bg-gray-800 p-3 rounded-lg">
                    <div className="text-sm text-gray-400">Complexity</div>
                    <div className="text-lg font-bold text-purple-400">{realAudioData.harmonicComplexity}</div>
                  </div>
                  <div className="bg-gray-800 p-3 rounded-lg">
                    <div className="text-sm text-gray-400">Stability</div>
                    <div className="text-lg font-bold text-orange-400">{realAudioData.rhythmStability}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Audio Features */}
                  <div>
                    <h4 className="font-semibold mb-3 text-cyan-400">Audio Features (13 params)</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Spectral Centroid:</span>
                        <span className="font-mono">{realAudioData.spectralCentroid} Hz</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Spectral Rolloff:</span>
                        <span className="font-mono">{realAudioData.spectralRolloff} Hz</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Zero Crossing Rate:</span>
                        <span className="font-mono">{realAudioData.zeroCrossingRate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Dynamic Range:</span>
                        <span className="font-mono">{realAudioData.dynamicRange} dB</span>
                      </div>
                    </div>
                  </div>

                  {/* Frequency Bands */}
                  <div>
                    <h4 className="font-semibold mb-3 text-pink-400">Frequency Bands (7 params)</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Sub-Bass (20-60Hz):</span>
                        <span className="font-mono">{realAudioData.subBass}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Bass (60-250Hz):</span>
                        <span className="font-mono">{realAudioData.bass}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Mid (500-2kHz):</span>
                        <span className="font-mono">{realAudioData.mid}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Presence (4-6kHz):</span>
                        <span className="font-mono">{realAudioData.presence}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Dataset Generation Controls */}
            <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Settings className="text-orange-400" size={20} />
                Dataset Generation & Management
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <button
                  onClick={() => generateMLData(10)}
                  className="p-4 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold transition-colors flex flex-col items-center gap-2"
                >
                  <Brain size={24} />
                  <span>Generate 10</span>
                  <span className="text-xs opacity-75">Quick Sample</span>
                </button>

                <button
                  onClick={() => generateMLData(50)}
                  className="p-4 bg-green-600 hover:bg-green-700 rounded-xl font-semibold transition-colors flex flex-col items-center gap-2"
                >
                  <BarChart3 size={24} />
                  <span>Generate 50</span>
                  <span className="text-xs opacity-75">Standard Set</span>
                </button>

                <button
                  onClick={() => generateMLData(100)}
                  className="p-4 bg-purple-600 hover:bg-purple-700 rounded-xl font-semibold transition-colors flex flex-col items-center gap-2"
                >
                  <Database size={24} />
                  <span>Generate 100</span>
                  <span className="text-xs opacity-75">Large Dataset</span>
                </button>

                <button
                  onClick={() => generateMLData(500)}
                  className="p-4 bg-pink-600 hover:bg-pink-700 rounded-xl font-semibold transition-colors flex flex-col items-center gap-2"
                >
                  <Zap size={24} />
                  <span>Generate 500</span>
                  <span className="text-xs opacity-75">Production</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <button
                  onClick={() => exportMLDataset('json')}
                  disabled={mlDatasetSize === 0}
                  className="p-4 bg-orange-600 hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <Download size={20} />
                  Export JSON
                </button>

                <button
                  onClick={() => exportMLDataset('csv')}
                  disabled={mlDatasetSize === 0}
                  className="p-4 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <Save size={20} />
                  Export CSV
                </button>

                <button
                  onClick={() => {
                    mlServiceRef.current.clearDataset();
                    setMlDatasetSize(0);
                  }}
                  disabled={mlDatasetSize === 0}
                  className="p-4 bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <X size={20} />
                  Clear Dataset
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-white">Real-time Collection</h4>
                  <p className="text-sm text-gray-400">Automatically collect data from live audio analysis</p>
                </div>
                <button
                  onClick={() => {
                    if (isCollectingData) {
                      mlServiceRef.current.stopDataCollection();
                    } else {
                      mlServiceRef.current.startDataCollection();
                    }
                    setIsCollectingData(!isCollectingData);
                  }}
                  className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                    isCollectingData 
                      ? 'bg-red-600 hover:bg-red-700 text-white' 
                      : 'bg-green-600 hover:bg-green-700 text-white'
                  }`}
                >
                  {isCollectingData ? 'Stop Collection' : 'Start Collection'}
                </button>
              </div>
            </div>

            {/* ML Model Training Info */}
            <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
              <h3 className="text-lg font-semibold mb-4 text-purple-400">🧠 ML Model Training Pipeline</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl mb-2">📊</div>
                  <h4 className="font-semibold mb-2">Data Processing</h4>
                  <p className="text-sm text-gray-400">64+ audio features extracted per sample including spectral, temporal, and harmonic characteristics</p>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl mb-2">🎯</div>
                  <h4 className="font-semibold mb-2">Target Prediction</h4>
                  <p className="text-sm text-gray-400">Crowd engagement scores across 4 dimensions: Physical, Emotional, Mental, Spiritual</p>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl mb-2">🚀</div>
                  <h4 className="font-semibold mb-2">Model Output</h4>
                  <p className="text-sm text-gray-400">Real-time track recommendations with confidence scores and reasoning</p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                <h4 className="font-semibold text-blue-400 mb-2">Ready for TensorFlow/PyTorch</h4>
                <p className="text-sm text-gray-300">Dataset includes normalized features suitable for training neural networks, decision trees, and ensemble models. Export includes feature descriptions and preprocessing recommendations.</p>
              </div>
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div className="space-y-6">
            <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold flex items-center gap-3">
                    <BarChart3 className="text-green-400" size={28} />
                    Enhanced Performance Analytics
                  </h2>
                  <p className="text-gray-400">AI-powered insights with real-time audio correlation</p>
                </div>
                
                <div className="flex gap-4">
                  <select className="px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white">
                    <option value="7d">Last 7 Days</option>
                    <option value="30d">Last 30 Days</option>
                    <option value="90d">Last 3 Months</option>
                  </select>
                  
                  <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center gap-2">
                    <Download size={16} />
                    Export Report
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-400">94.2%</div>
                  <div className="text-sm text-gray-400">Avg Energy</div>
                  <div className="text-xs text-green-400 mt-1">↑ 5.2%</div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-400">3.2K</div>
                  <div className="text-sm text-gray-400">Total Attendees</div>
                  <div className="text-xs text-blue-400 mt-1">↑ 12%</div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-purple-400">4.8</div>
                  <div className="text-sm text-gray-400">Performance Score</div>
                  <div className="text-xs text-purple-400 mt-1">↑ 0.3</div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-orange-400">87%</div>
                  <div className="text-sm text-gray-400">AI Accuracy</div>
                  <div className="text-xs text-orange-400 mt-1">↑ 2%</div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-pink-400">$2.8K</div>
                  <div className="text-sm text-gray-400">Revenue</div>
                  <div className="text-xs text-pink-400 mt-1">↑ 18%</div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-cyan-400">
                    {audioEnabled ? 'LIVE' : '4.6'}
                  </div>
                  <div className="text-sm text-gray-400">
                    {audioEnabled ? 'Audio Feed' : 'Satisfaction'}
                  </div>
                  <div className="text-xs text-cyan-400 mt-1">
                    {audioEnabled ? 'Active' : '↑ 0.2'}
                  </div>
                </div>
              </div>
            </div>

            {/* Real-time Performance with Audio Correlation */}
            <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="text-green-400" size={20} />
                Real-time Performance
                {audioEnabled && <span className="text-xs bg-green-900 text-green-400 px-2 py-1 rounded">Audio Enhanced</span>}
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={energyData}>
                  <defs>
                    <linearGradient id="energyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.1}/>
                    </linearGradient>
                    <linearGradient id="crowdGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="time" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid #374151',
                      borderRadius: '8px'
                    }}
                  />
                  <Area type="monotone" dataKey="energy" stroke="#10B981" fill="url(#energyGrad)" name="Energy Level" />
                  <Area type="monotone" dataKey="people" stroke="#3B82F6" fill="url(#crowdGrad)" name="Crowd Size" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Enhanced Track Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Music className="text-orange-400" size={20} />
                  AI-Enhanced Track Analysis
                </h3>
                <div className="space-y-4">
                  {currentData.recommendations.map((track, i) => (
                    <div key={i} className="p-4 bg-gray-800 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-semibold text-white">{track.title}</div>
                          <div className="text-sm text-gray-400">{track.artist}</div>
                          <div className="text-xs text-gray-500">{track.bpm} BPM • {track.key}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-green-400">{Math.round(track.score * 100)}%</div>
                          <div className="text-xs text-gray-400">AI Score</div>
                        </div>
                      </div>
                      
                      <div className="text-xs text-blue-400 mb-2">{track.reasoning}</div>
                      
                      {audioEnabled && (
                        <div className="text-xs text-purple-400">
                          Audio Match: {track.audioMatch} Hz
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Users className="text-blue-400" size={20} />
                  Audience Intelligence
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <RechartsPieChart>
                    <Pie
                      data={[
                        { name: 'Electronic Lovers', value: 35, color: '#8884d8' },
                        { name: 'Bass Heads', value: 28, color: '#82ca9d' },
                        { name: 'Mainstream', value: 22, color: '#ffc658' },
                        { name: 'Underground', value: 15, color: '#ff7c7c' }
                      ]}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {COLORS.map((color, index) => (
                        <Cell key={`cell-${index}`} fill={color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RechartsPieChart>
                </ResponsiveContainer>
                
                <div className="mt-4 space-y-2">
                  {[
                    { name: 'Electronic Lovers', value: 35, engagement: 92 },
                    { name: 'Bass Heads', value: 28, engagement: 96 },
                    { name: 'Mainstream', value: 22, engagement: 74 },
                    { name: 'Underground', value: 15, engagement: 88 }
                  ].map((segment, i) => (
                    <div key={i} className="flex items-center justify-between p-2 bg-gray-800 rounded">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: COLORS[i % COLORS.length] }}
                        />
                        <span className="text-sm">{segment.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold">{segment.value}%</div>
                        <div className="text-xs text-green-400">{segment.engagement}% engaged</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'controls':
        return (
          <div className="space-y-6">
            <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <Music className="text-blue-400" size={28} />
                Professional DJ Controls
              </h2>
              <p className="text-gray-400 mb-6">Full mixing interface with real-time audio integration</p>
            </div>

            {/* Enhanced Hardware Status */}
            <div className="bg-gray-900/90 backdrop-blur-sm p-4 rounded-xl border border-gray-700">
              <h3 className="text-lg font-semibold mb-4">Enhanced Hardware Status</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className={`flex items-center gap-2 p-3 rounded-lg ${
                  hardwareStatus.midi ? 'bg-green-900 text-green-400' : 'bg-red-900 text-red-400'
                }`}>
                  <Sliders size={16} />
                  <span className="text-sm">MIDI: {hardwareStatus.midi ? 'Connected' : 'Offline'}</span>
                </div>
                <div className={`flex items-center gap-2 p-3 rounded-lg ${
                  hardwareStatus.pioneer ? 'bg-green-900 text-green-400' : 'bg-gray-800 text-gray-400'
                }`}>
                  <Disc size={16} />
                  <span className="text-sm">Pioneer: {hardwareStatus.pioneer ? 'Linked' : 'Offline'}</span>
                </div>
                <div className={`flex items-center gap-2 p-3 rounded-lg ${
                  hardwareStatus.serato ? 'bg-green-900 text-green-400' : 'bg-gray-800 text-gray-400'
                }`}>
                  <MonitorSpeaker size={16} />
                  <span className="text-sm">Serato: {hardwareStatus.serato ? 'Synced' : 'Offline'}</span>
                </div>
                <div className={`flex items-center gap-2 p-3 rounded-lg ${
                  audioEnabled ? 'bg-green-900 text-green-400' : 'bg-gray-800 text-gray-400'
                }`}>
                  <Mic size={16} />
                  <span className="text-sm">Audio: {audioEnabled ? 'Live' : 'Offline'}</span>
                </div>
              </div>
            </div>

            {/* Enhanced DJ Interface with Real Audio */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[1, 2].map(deckNum => (
                <div key={deckNum} className="bg-gray-800 p-6 rounded-xl border border-gray-600">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">Deck {deckNum} {audioEnabled && '(Live)'}</h3>
                    <div className="flex gap-2">
                      <button className="px-3 py-1 bg-orange-600 rounded text-sm">CUE</button>
                      <button className="px-3 py-1 bg-blue-600 rounded text-sm">SYNC</button>
                      {audioEnabled && <button className="px-3 py-1 bg-green-600 rounded text-sm">AI</button>}
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="font-semibold text-white">{currentTrack.title}</div>
                    <div className="text-sm text-gray-400">{currentTrack.artist}</div>
                    <div className="text-sm text-gray-400">
                      {audioEnabled && realAudioData ? realAudioData.bpm : currentTrack.bpm} BPM • Key: {currentTrack.key} • 4:20
                    </div>
                    {audioEnabled && realAudioData && (
                      <div className="text-xs text-green-400 mt-1">
                        Audio Quality: {(realAudioData.signalQuality * 100).toFixed(0)}% • Energy: {realAudioData.energy}
                      </div>
                    )}
                  </div>

                  {/* Enhanced Waveform with Real Audio */}
                  <div className="mb-4">
                    <div className="h-16 bg-gray-900 rounded flex items-end gap-1 px-2">
                      {audioEnabled && realAudioData ? 
                        realAudioData.frequency.slice(0, 50).map((value, i) => (
                          <div
                            key={i}
                            className="bg-green-400 w-1 rounded-t transition-all duration-100"
                            style={{ height: `${(value / 255) * 100}%` }}
                          />
                        )) :
                        Array.from({length: 50}, (_,                  <Area
                    type="monotone"
                    dataKey="energy"
                    stroke="#10B981"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#energyGradient)"
                    name="Energy Level"
                  />
                  {audioEnabled && (
                    <Area
                      type="monotone"
                      dataKey="audioQuality"
                      stroke="#8B5CF6"
                      strokeWidth={2}
                      fillOpacity={0.3}
                      fill="url(#audioGradient)"
                      name="Audio Quality"
                    />
                  )}
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        );

      case 'audio':
        return (
          <div className="space-y-6">
            {/* Audio Analysis Header */}
            <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <Mic className="text-purple-400" size={28} />
                Advanced Audio Analysis
              </h2>
              <p className="text-gray-400 mb-4">Real-time audio processing with professional-grade analysis</p>
              
              <div className="flex items-center gap-4">
                <button
                  onClick={audioEnabled ? disableAudio : enableAudio}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
                    audioEnabled 
                      ? 'bg-red-600 hover:bg-red-700 text-white' 
                      : 'bg-green-600 hover:bg-green-700 text-white'
                  }`}
                >
                  {audioEnabled ? <MicOff size={20} /> : <Mic size={20} />}
                  {audioEnabled ? 'Stop Audio Analysis' : 'Start Audio Analysis'}
                </button>
                
                {audioEnabled && realAudioData && (
                  <div className="flex items-center gap-2 px-4 py-2 bg-green-900 text-green-400 rounded-lg">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="font-semibold">Recording: {((Date.now() - realAudioData.timestamp) / 1000).toFixed(0)}s</span>
                  </div>
                )}
              </div>
            </div>

            {audioEnabled && realAudioData ? (
              <>
                {/* Comprehensive Audio Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Basic Metrics */}
                  <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                    <h3 className="text-lg font-semibold mb-4 text-blue-400">Basic Audio Metrics</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>Volume (RMS)</span>
                        <span className="font-bold text-blue-400">{realAudioData.volume} dB</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Total Energy</span>
                        <span className="font-bold text-green-400">{realAudioData.energy}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Detected BPM</span>
                        <span className="font-bold text-purple-400">{realAudioData.bpm}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Signal Quality</span>
                        <span className="font-bold text-orange-400">{(realAudioData.signalQuality * 100).toFixed(0)}%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Noise Floor</span>
                        <span className="font-bold text-red-400">{realAudioData.noiseFloor}</span>
                      </div>
                    </div>
                  </div>

                  {/* Spectral Features */}
                  <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                    <h3 className="text-lg font-semibold mb-4 text-cyan-400">Spectral Analysis</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>Spectral Centroid</span>
                        <span className="font-bold text-cyan-400">{realAudioData.spectralCentroid} Hz</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Spectral Rolloff</span>
                        <span className="font-bold text-indigo-400">{realAudioData.spectralRolloff} Hz</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Zero Crossing Rate</span>
                        <span className="font-bold text-emerald-400">{realAudioData.zeroCrossingRate}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Dynamic Range</span>
                        <span className="font-bold text-yellow-400">{realAudioData.dynamicRange} dB</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Harmonic Complexity</span>
                        <span className="font-bold text-rose-400">{realAudioData.harmonicComplexity}</span>
                      </div>
                    </div>
                  </div>

                  {/* Musical Features */}
                  <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                    <h3 className="text-lg font-semibold mb-4 text-pink-400">Musical Analysis</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>Rhythm Stability</span>
                        <span className="font-bold text-pink-400">{realAudioData.rhythmStability}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Key Detection</span>
                        <span className="font-bold text-violet-400">C Major</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Mode</span>
                        <span className="font-bold text-fuchsia-400">Major</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Tempo Confidence</span>
                        <span className="font-bold text-sky-400">87%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Beat Strength</span>
                        <span className="font-bold text-lime-400">Strong</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Frequency Band Analysis */}
                <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                  <h3 className="text-lg font-semibold mb-4">Frequency Band Analysis</h3>
                  <div className="grid grid-cols-2 md:grid-cols-7 gap-4 mb-6">
                    {[
                      { name: 'Sub-Bass', value: realAudioData.subBass, color: 'text-red-400', range: '20-60Hz' },
                      { name: 'Bass', value: realAudioData.bass, color: 'text-orange-400', range: '60-250Hz' },
                      { name: 'Low-Mid', value: realAudioData.lowMid, color: 'text-yellow-400', range: '250-500Hz' },
                      { name: 'Mid', value: realAudioData.mid, color: 'text-green-400', range: '500-2kHz' },
                      { name: 'High-Mid', value: realAudioData.highMid, color: 'text-blue-400', range: '2-4kHz' },
                      { name: 'Presence', value: realAudioData.presence, color: 'text-purple-400', range: '4-6kHz' },
                      { name: 'Brilliance', value: realAudioData.brilliance, color: 'text-pink-400', range: '6-20kHz' }
                    ].map((band, i) => (
                      <div key={i} className="text-center">
                        <div className={`text-2xl font-bold ${band.color} mb-1`}>{band.value}</div>
                        <div className="text-sm font-semibold text-white">{band.name}</div>
                        <div className="text-xs text-gray-400">{band.range}</div>
                        <div className="mt-2 w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                          <div 
                            className={`h-2 rounded-full transition-all duration-300 ${
                              band.color.replace('text-', 'bg-')
                            }`}
                            style={{ width: `${(band.value / 100) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Real-time Visualizations */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Spectrum Analyzer */}
                  <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                    <h3 className="text-lg font-semibold mb-4">Real-time Spectrum</h3>
                    <div className="h-48 bg-gray-800 rounded-lg p-4">
                      <div className="flex items-end justify-center h-full gap-1">
                        {realAudioData.frequency.map((value, i) => (
                          <div
                            key={i}
                            className="bg-gradient-to-t from-blue-500 via-green-500 to-yellow-400 transition-all duration-75"
                            style={{ 
                              width: '3px',
                              height: `${(value / 255) * 100}%`,
                              borderRadius: '1px'
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Waveform Display */}
                  <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                    <h3 className="text-lg font-semibold mb-4">Live Waveform</h3>
                    <div className="h-48 bg-gray-800 rounded-lg p-4">
                      <div className="flex items-center justify-center h-full">
                        {realAudioData.waveform.slice(0, 200).map((value, i) => (
                          <div
                            key={i}
                            className="bg-green-400 transition-all duration-50"
                            style={{ 
                              width: '1px',
                              height: `${Math.abs((value - 128) / 128) * 100}%`,
                              marginTop: value < 128 ? `${((128 - value) / 128) * 50}%` : '0'
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-gray-900/90 backdrop-blur-sm p-12 rounded-xl border border-gray-700 text-center">
                <Mic size={64} className="mx-auto mb-4 text-gray-400" />
                <h3 className="text-xl font-semibold mb-2">Audio Analysis Not Active</h3>
                <p className="text-gray-400 mb-6">Enable real-time audio analysis to see advanced metrics and visualizations</p>
                <button
                  onClick={enableAudio}
                  className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors"
                >
                  Start Audio Analysis
                </button>
              </div>
            )}
          </div>
        );

      case 'hardware':
        return (
          <div className="space-y-6">
            {/* Hardware Status Overview */}
            <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <Sliders className="text-orange-400" size={28} />
                Hardware Integration
              </h2>
              <p className="text-gray-400 mb-6">Professional DJ equipment connectivity and control</p>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-400">{hardwareStatus.devices.length}</div>
                  <div className="text-sm text-gray-400">Connected Devices</div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                  <div className={`text-2xl font-bold ${hardwareStatus.midi ? 'text-green-400' : 'text-red-400'}`}>
                    {hardwareStatus.midi ? 'ON' : 'OFF'}
                  </div>
                  <div className="text-sm text-gray-400">MIDI Status</div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                  <div className={`text-2xl font-bold ${hardwareStatus.pioneer ? 'text-green-400' : 'text-gray-400'}`}>
                    {hardwareStatus.pioneer ? 'LINKED' : 'OFFLINE'}
                  </div>
                  <div className="text-sm text-gray-400">Pioneer DJ</div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                  <div className={`text-2xl font-bold ${hardwareStatus.serato ? 'text-green-400' : 'text-gray-400'}`}>
                    {hardwareStatus.serato ? 'SYNCED' : 'OFFLINE'}
                  </div>
                  <div className="text-sm text-gray-400">Serato DJ</div>
                </div>
              </div>
            </div>

            {/* MIDI Devices */}
            <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Bluetooth className="text-blue-400" size={20} />
                MIDI Controllers
              </h3>
              
              {hardwareStatus.devices.length > 0 ? (
                <div className="space-y-3">
                  {hardwareStatus.devices.map((device, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                      <div>
                        <div className="font-semibold text-white">{device.name}</div>
                        <div className="text-sm text-gray-400">{device.manufacturer} • {device.type}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span className="text-sm text-green-400">Connected</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Sliders size={48} className="mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-400">No MIDI devices detected</p>
                  <button
                    onClick={() => hardwareServiceRef.current.initializeMIDI()}
                    className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                  >
                    Scan for Devices
                  </button>
                </div>
              )}
            </div>

            {/* Pioneer DJ Integration */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Disc className="text-purple-400" size={20} />
                  Pioneer DJ
                </h3>
                
                <div className={`mb-4 p-4 rounded-lg ${
                  hardwareStatus.pioneer ? 'bg-green-900/30 border border-green-500/30' : 'bg-gray-800'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">Connection Status</span>
                    <span className={`px-2 py-1 rounded text-sm ${
                      hardwareStatus.pioneer ? 'bg-green-600 text-white' : 'bg-gray-600 text-gray-300'
                    }`}>
                      {hardwareStatus.pioneer ? 'Connected' : 'Disconnected'}
                    </span>
                  </div>
                  
                  {hardwareStatus.pioneer && (
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Model:</span>
                        <span className="font-semibold">CDJ-3000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Firmware:</span>
                        <span className="font-semibold">v1.54</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tracks Available:</span>
                        <span className="font-semibold">1,247</span>
                      </div>
                      <div className="flex justify-between">
                        <span>BPM Sync:</span>
                        <span className="font-semibold text-green-400">Active</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <button className="w-full p-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
                    Sync Track Metadata
                  </button>
                  <button className="w-full p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                    Import Playlists
                  </button>
                </div>
              </div>

              {/* Serato Integration */}
              <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <MonitorSpeaker className="text-green-400" size={20} />
                  Serato DJ
                </h3>
                
                <div className={`mb-4 p-4 rounded-lg ${
                  hardwareStatus.serato ? 'bg-green-900/30 border border-green-500/30' : 'bg-gray-800'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">Connection Status</span>
                    <span className={`px-2 py-1 rounded text-sm ${
                      hardwareStatus.serato ? 'bg-green-600 text-white' : 'bg-gray-600 text-gray-300'
                    }`}>
                      {hardwareStatus.serato ? 'Synced' : 'Offline'}
                    </span>
                  </div>
                  
                  {hardwareStatus.serato ? (
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Version:</span>
                        <span className="font-semibold">3.0.10</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Library Size:</span>
                        <span className="font-semibold">3,421 tracks</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Crates:</span>
                        <span className="font-semibold">47</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Performance Data:</span>
                        <span className="font-semibold text-green-400">Syncing</span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-gray-400 text-sm">Serato DJ software not detected. Ensure Serato is running and API access is enabled.</p>
                  )}
                </div>

                <div className="space-y-2">
                  <button className="w-full p-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
                    {hardwareStatus.serato ? 'Refresh Connection' : 'Connect to Serato'}
                  </button>
                  <button className="w-full p-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors">
                    Export Performance Data
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'social':
        return (
          <div className="space-y-6">
            {/* Social Media Overview */}
            <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <Twitter className="text-blue-400" size={28} />
                Social Media Integration
              </h2>
              <p className="text-gray-400 mb-6">Real-time social engagement and platform analytics</p>
              
              {socialMetrics && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-gray-800 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-green-400">{socialMetrics.spotify.followers.toLocaleString()}</div>
                    <div className="text-sm text-gray-400">Spotify Followers</div>
                  </div>
                  <div className="bg-gray-800 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-blue-400">{socialMetrics.twitter.reach.toLocaleString()}</div>
                    <div className="text-sm text-gray-400">Twitter Reach</div>
                  </div>
                  <div className="bg-gray-800 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-pink-400">{socialMetrics.instagram.storyViews}</div>
                    <div className="text-sm text-gray-400">Story Views</div>
                  </div>
                  <div className="bg-gray-800 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-purple-400">{(socialMetrics.twitter.sentiment * 100).toFixed(0)}%</div>
                    <div className="text-sm text-gray-400">Positive Sentiment</div>
                  </div>
                </div>
              )}
            </div>

            {/* Platform Integrations */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Spotify */}
              <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Music className="text-green-400" size={20} />
                  Spotify Analytics
                </h3>
                
                {socialMetrics && (
                  <>
                    <div className="mb-4 p-4 bg-green-900/20 border border-green-500/30 rounded-lg">
                      <div className="text-sm text-green-400 mb-2">Currently Playing</div>
                      <div className="font-semibold text-white">{socialMetrics.spotify.currentTrack}</div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Monthly Listeners</span>
                        <span className="font-bold text-green-400">{socialMetrics.spotify.monthlyListeners.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Playlist Reach</span>
                        <span className="font-bold text-green-400">{socialMetrics.spotify.playlistReach.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Growth Rate</span>
                        <span className="font-bold text-green-400">+12.3%</span>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2">
                      <button className="w-full p-2 bg-green-600 hover:bg-green-700 text-white rounded-lg">
                        Update Now Playing
                      </button>
                      <button className="w-full p-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg">
                        Create Set Playlist
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Twitter */}
              <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Twitter className="text-blue-400" size={20} />
                  Twitter Engagement
                </h3>
                
                {socialMetrics && (
                  <>
                    <div className="mb-4">
                      <div className="text-sm text-gray-400 mb-2">Trending Hashtags</div>
                      <div className="flex flex-wrap gap-2">
                        {socialMetrics.twitter.hashtags.map((tag, i) => (
                          <span key={i} className="px-2 py-1 bg-blue-900 text-blue-400 rounded text-sm">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Live Mentions</span>
                        <span className="font-bold text-blue-400">{socialMetrics.twitter.mentions}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Engagement Rate</span>
                        <span className="font-bold text-blue-400">{(socialMetrics.instagram.engagement * 100).toFixed(1)}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Sentiment Score</span>
                        <span className="font-bold text-green-400">{(socialMetrics.twitter.sentiment * 100).toFixed(0)}%</span>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2">
                      <button className="w-full p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
                        Post Set Update
                      </button>
                      <button className="w-full p-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg">
                        Monitor Mentions
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Instagram Live */}
            <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Instagram className="text-pink-400" size={20} />
                Instagram Live Stream
              </h3>
              
              {socialMetrics && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-pink-400 mb-2">{socialMetrics.instagram.liveViewers}</div>
                    <div className="text-sm text-gray-400">Live Viewers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-pink-400 mb-2">{socialMetrics.instagram.storyViews}</div>
                    <div className="text-sm text-gray-400">Story Views</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-pink-400 mb-2">{(socialMetrics.instagram.engagement * 100).toFixed(0)}%</div>
                    <div className="text-sm text-gray-400">Engagement</div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex gap-4">
                <button className="flex-1 p-3 bg-pink-600 hover:bg-pink-700 text-white rounded-lg font-semimport React, { useState, useEffect, useRef } from 'react';
import { 
  Play, Pause, SkipForward, Volume2, Users, Thermometer, Activity, TrendingUp, 
  AlertTriangle, Zap, Settings, Database, Mic, Brain, Eye, BarChart3,
  Sliders, Disc, MonitorSpeaker, Headphones, RefreshCw, Save, Download,
  Menu, X, Home, Music, Link, Smartphone, ChevronRight, Square, SkipBack,
  Calendar, Filter, Search, Target, Clock, PieChart, LineChart, Upload,
  Wifi, Cloud, Twitter, Instagram, Youtube, Bluetooth, MicOff
} from 'lucide-react';
import { 
  LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, BarChart, Bar, PieChart as RechartsPieChart, Pie, Cell,
  RadialBarChart, RadialBar, ScatterChart, Scatter
} from 'recharts';

// Enhanced Audio Service for Real-Time Processing
class EnhancedAudioService {
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private microphone: MediaStreamAudioSourceNode | null = null;
  private dataArray: Uint8Array | null = null;
  private frequencyArray: Uint8Array | null = null;
  private isListening = false;
  private bpmDetector: BPMDetector | null = null;

  async initialize(): Promise<boolean> {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
          sampleRate: 44100
        } 
      });

      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({
        sampleRate: 44100
      });
      
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 4096;
      this.analyser.smoothingTimeConstant = 0.8;
      this.analyser.minDecibels = -90;
      this.analyser.maxDecibels = -10;
      
      this.microphone = this.audioContext.createMediaStreamSource(stream);
      this.microphone.connect(this.analyser);
      
      this.dataArray = new Uint8Array(this.analyser.frequencyBinCount);
      this.frequencyArray = new Uint8Array(this.analyser.frequencyBinCount);
      this.bpmDetector = new BPMDetector(this.audioContext.sampleRate);
      
      this.isListening = true;
      console.log('🎤 Enhanced Audio Service initialized');
      return true;
    } catch (error) {
      console.error('❌ Audio initialization failed:', error);
      return false;
    }
  }

  getAdvancedAudioData() {
    if (!this.analyser || !this.dataArray || !this.frequencyArray || !this.isListening) {
      return this.getEmptyData();
    }

    this.analyser.getByteFrequencyData(this.frequencyArray);
    this.analyser.getByteTimeDomainData(this.dataArray);

    // Advanced frequency analysis
    const nyquist = (this.audioContext?.sampleRate || 44100) / 2;
    const binWidth = nyquist / this.frequencyArray.length;
    
    // Sub-bass (20-60 Hz)
    const subBass = this.getFrequencyBandEnergy(0, Math.floor(60 / binWidth));
    // Bass (60-250 Hz)
    const bass = this.getFrequencyBandEnergy(Math.floor(60 / binWidth), Math.floor(250 / binWidth));
    // Low-mid (250-500 Hz)
    const lowMid = this.getFrequencyBandEnergy(Math.floor(250 / binWidth), Math.floor(500 / binWidth));
    // Mid (500-2000 Hz)
    const mid = this.getFrequencyBandEnergy(Math.floor(500 / binWidth), Math.floor(2000 / binWidth));
    // High-mid (2-4 kHz)
    const highMid = this.getFrequencyBandEnergy(Math.floor(2000 / binWidth), Math.floor(4000 / binWidth));
    // Presence (4-6 kHz)
    const presence = this.getFrequencyBandEnergy(Math.floor(4000 / binWidth), Math.floor(6000 / binWidth));
    // Brilliance (6-20 kHz)
    const brilliance = this.getFrequencyBandEnergy(Math.floor(6000 / binWidth), Math.floor(20000 / binWidth));

    // Calculate RMS for overall volume
    let rms = 0;
    for (let i = 0; i < this.dataArray.length; i++) {
      const normalized = (this.dataArray[i] - 128) / 128;
      rms += normalized * normalized;
    }
    rms = Math.sqrt(rms / this.dataArray.length) * 100;

    // Spectral features
    const spectralCentroid = this.calculateSpectralCentroid();
    const spectralRolloff = this.calculateSpectralRolloff();
    const zeroCrossingRate = this.calculateZeroCrossingRate();
    
    // Energy and dynamics
    const totalEnergy = Array.from(this.frequencyArray).reduce((a, b) => a + b, 0) / this.frequencyArray.length;
    const dynamicRange = Math.max(...Array.from(this.frequencyArray)) - Math.min(...Array.from(this.frequencyArray));
    
    // BPM detection
    const detectedBPM = this.bpmDetector?.detectBPM(Array.from(this.dataArray)) || 0;
    
    // Harmonic analysis
    const harmonicComplexity = this.calculateHarmonicComplexity();
    const rhythmStability = this.calculateRhythmStability();

    return {
      // Basic metrics
      volume: Math.round(rms),
      energy: Math.round(totalEnergy),
      bpm: Math.round(detectedBPM),
      
      // Frequency bands
      subBass: Math.round(subBass),
      bass: Math.round(bass),
      lowMid: Math.round(lowMid),
      mid: Math.round(mid),
      highMid: Math.round(highMid),
      presence: Math.round(presence),
      brilliance: Math.round(brilliance),
      
      // Advanced features
      spectralCentroid: Math.round(spectralCentroid),
      spectralRolloff: Math.round(spectralRolloff),
      zeroCrossingRate: Math.round(zeroCrossingRate * 1000) / 1000,
      dynamicRange: Math.round(dynamicRange),
      harmonicComplexity: Math.round(harmonicComplexity * 100) / 100,
      rhythmStability: Math.round(rhythmStability * 100) / 100,
      
      // Raw data for visualization
      frequency: Array.from(this.frequencyArray).slice(0, 128),
      waveform: Array.from(this.dataArray).slice(0, 256),
      
      // Quality indicators
      signalQuality: this.calculateSignalQuality(),
      noiseFloor: this.calculateNoiseFloor(),
      
      timestamp: Date.now()
    };
  }

  private getEmptyData() {
    return {
      volume: 0, energy: 0, bpm: 0, subBass: 0, bass: 0, lowMid: 0, mid: 0,
      highMid: 0, presence: 0, brilliance: 0, spectralCentroid: 0, spectralRolloff: 0,
      zeroCrossingRate: 0, dynamicRange: 0, harmonicComplexity: 0, rhythmStability: 0,
      frequency: Array(128).fill(0), waveform: Array(256).fill(128),
      signalQuality: 0, noiseFloor: 0, timestamp: Date.now()
    };
  }

  private getFrequencyBandEnergy(startBin: number, endBin: number): number {
    if (!this.frequencyArray) return 0;
    let sum = 0;
    for (let i = startBin; i < Math.min(endBin, this.frequencyArray.length); i++) {
      sum += this.frequencyArray[i];
    }
    return sum / (endBin - startBin);
  }

  private calculateSpectralCentroid(): number {
    if (!this.frequencyArray) return 0;
    let weightedSum = 0;
    let magnitudeSum = 0;
    for (let i = 0; i < this.frequencyArray.length; i++) {
      weightedSum += i * this.frequencyArray[i];
      magnitudeSum += this.frequencyArray[i];
    }
    return magnitudeSum > 0 ? (weightedSum / magnitudeSum) * 20 : 0;
  }

  private calculateSpectralRolloff(): number {
    if (!this.frequencyArray) return 0;
    const totalEnergy = Array.from(this.frequencyArray).reduce((a, b) => a + b, 0);
    const threshold = totalEnergy * 0.85;
    let cumulativeEnergy = 0;
    for (let i = 0; i < this.frequencyArray.length; i++) {
      cumulativeEnergy += this.frequencyArray[i];
      if (cumulativeEnergy >= threshold) {
        return i * 20; // Convert to Hz approximation
      }
    }
    return 0;
  }

  private calculateZeroCrossingRate(): number {
    if (!this.dataArray) return 0;
    let crossings = 0;
    for (let i = 1; i < this.dataArray.length; i++) {
      if ((this.dataArray[i] >= 128 && this.dataArray[i-1] < 128) ||
          (this.dataArray[i] < 128 && this.dataArray[i-1] >= 128)) {
        crossings++;
      }
    }
    return crossings / this.dataArray.length;
  }

  private calculateHarmonicComplexity(): number {
    if (!this.frequencyArray) return 0;
    // Simplified harmonic complexity calculation
    const peaks = this.findSpectralPeaks();
    return Math.min(peaks.length / 10, 1);
  }

  private calculateRhythmStability(): number {
    // Simplified rhythm stability - would need temporal analysis in real implementation
    return 0.7 + Math.random() * 0.3;
  }

  private findSpectralPeaks(): number[] {
    if (!this.frequencyArray) return [];
    const peaks = [];
    const threshold = 50;
    for (let i = 1; i < this.frequencyArray.length - 1; i++) {
      if (this.frequencyArray[i] > threshold &&
          this.frequencyArray[i] > this.frequencyArray[i-1] &&
          this.frequencyArray[i] > this.frequencyArray[i+1]) {
        peaks.push(i);
      }
    }
    return peaks;
  }

  private calculateSignalQuality(): number {
    if (!this.dataArray) return 0;
    const rms = Math.sqrt(Array.from(this.dataArray).reduce((a, b) => a + (b-128)*(b-128), 0) / this.dataArray.length);
    return Math.min(rms / 30, 1);
  }

  private calculateNoiseFloor(): number {
    if (!this.frequencyArray) return 0;
    const sorted = Array.from(this.frequencyArray).sort((a, b) => a - b);
    return sorted[Math.floor(sorted.length * 0.1)];
  }

  stop() {
    if (this.microphone) this.microphone.disconnect();
    if (this.audioContext) this.audioContext.close();
    this.isListening = false;
  }

  isInitialized(): boolean {
    return this.isListening;
  }
}

// BPM Detection Class
class BPMDetector {
  private sampleRate: number;
  private beatHistory: number[] = [];
  private lastBeatTime = 0;

  constructor(sampleRate: number) {
    this.sampleRate = sampleRate;
  }

  detectBPM(audioData: number[]): number {
    // Simplified BPM detection - in real implementation would use FFT and autocorrelation
    const energy = audioData.reduce((a, b) => a + Math.abs(b - 128), 0) / audioData.length;
    const now = Date.now();
    
    if (energy > 20 && now - this.lastBeatTime > 300) { // Minimum 300ms between beats
      this.beatHistory.push(now);
      this.lastBeatTime = now;
      
      if (this.beatHistory.length > 8) {
        this.beatHistory = this.beatHistory.slice(-8);
        
        const intervals = [];
        for (let i = 1; i < this.beatHistory.length; i++) {
          intervals.push(this.beatHistory[i] - this.beatHistory[i-1]);
        }
        
        const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
        return Math.round(60000 / avgInterval);
      }
    }
    
    return 128; // Default BPM
  }
}

// Hardware Integration Service
class HardwareService {
  private midiAccess: any = null;
  private connectedDevices: Map<string, any> = new Map();

  async initializeMIDI(): Promise<boolean> {
    try {
      if (navigator.requestMIDIAccess) {
        this.midiAccess = await navigator.requestMIDIAccess();
        this.setupMIDIListeners();
        return true;
      }
    } catch (error) {
      console.error('MIDI initialization failed:', error);
    }
    return false;
  }

  private setupMIDIListeners() {
    if (!this.midiAccess) return;

    this.midiAccess.inputs.forEach((input: any) => {
      input.onmidimessage = (event: any) => {
        this.handleMIDIMessage(event.data);
      };
    });

    this.midiAccess.onstatechange = (event: any) => {
      this.updateDeviceStatus();
    };
  }

  private handleMIDIMessage(data: Uint8Array) {
    const [status, note, velocity] = data;
    // Handle MIDI control messages for DJ controllers
    console.log('MIDI:', { status, note, velocity });
  }

  private updateDeviceStatus() {
    // Update connected device status
    if (this.midiAccess) {
      this.connectedDevices.clear();
      this.midiAccess.inputs.forEach((input: any) => {
        this.connectedDevices.set(input.id, {
          name: input.name,
          manufacturer: input.manufacturer,
          type: 'MIDI',
          status: 'connected'
        });
      });
    }
  }

  getConnectedDevices() {
    return Array.from(this.connectedDevices.values());
  }

  // Simulate Pioneer DJ connection
  checkPioneerConnection(): boolean {
    return Math.random() > 0.3; // Simulate connection
  }

  // Simulate Serato connection
  checkSeratoConnection(): boolean {
    return Math.random() > 0.5; // Simulate connection
  }
}

// Social Media Integration Service
class SocialService {
  private connectedPlatforms: Set<string> = new Set();

  async connectSpotify(): Promise<boolean> {
    // Simulate Spotify connection
    this.connectedPlatforms.add('spotify');
    return true;
  }

  async connectTwitter(): Promise<boolean> {
    // Simulate Twitter connection
    this.connectedPlatforms.add('twitter');
    return true;
  }

  getSocialMetrics() {
    return {
      spotify: {
        currentTrack: 'Energy Builder - DJ Pro',
        followers: 1240 + Math.floor(Math.random() * 100),
        monthlyListeners: 15600 + Math.floor(Math.random() * 1000),
        playlistReach: 5420
      },
      twitter: {
        mentions: Math.floor(Math.random() * 50),
        hashtags: ['#djset', '#techno', '#livemusic'],
        sentiment: 0.85 + Math.random() * 0.15,
        reach: 8500 + Math.floor(Math.random() * 2000)
      },
      instagram: {
        storyViews: 890 + Math.floor(Math.random() * 200),
        liveViewers: 156 + Math.floor(Math.random() * 100),
        engagement: 0.78 + Math.random() * 0.2
      }
    };
  }

  isConnected(platform: string): boolean {
    return this.connectedPlatforms.has(platform);
  }
}

// ML Dataset Builder Service
class MLDatasetService {
  private datasetEntries: any[] = [];
  private isCollecting = false;

  startDataCollection() {
    this.isCollecting = true;
  }

  stopDataCollection() {
    this.isCollecting = false;
  }

  addEntry(audioData: any, crowdData: any, environmentalData: any) {
    if (!this.isCollecting) return;

    const entry = {
      id: Date.now() + Math.random(),
      timestamp: new Date().toISOString(),
      audioFeatures: {
        tempo: audioData.bpm,
        energy: audioData.energy / 100,
        spectralCentroid: audioData.spectralCentroid,
        spectralRolloff: audioData.spectralRolloff,
        zeroCrossingRate: audioData.zeroCrossingRate,
        harmonicComplexity: audioData.harmonicComplexity,
        rhythmStability: audioData.rhythmStability,
        frequencyBands: {
          subBass: audioData.subBass,
          bass: audioData.bass,
          lowMid: audioData.lowMid,
          mid: audioData.mid,
          highMid: audioData.highMid,
          presence: audioData.presence,
          brilliance: audioData.brilliance
        }
      },
      crowdMetrics: {
        totalPeople: crowdData.totalPeople,
        energyLevel: crowdData.overallEnergy,
        danceability: crowdData.danceability,
        zones: crowdData.zones.map(zone => ({
          id: zone.id,
          energy: zone.energyLevel,
          density: zone.density,
          movement: zone.movement
        }))
      },
      environmentalFactors: {
        temperature: environmentalData.temperature,
        noiseLevel: environmentalData.noiseLevel,
        venue: environmentalData.venue || 'Unknown',
        timeOfDay: new Date().getHours(),
        dayOfWeek: new Date().getDay()
      },
      engagementScore: this.calculateEngagementScore(crowdData, audioData)
    };

    this.datasetEntries.push(entry);
    return entry;
  }

  private calculateEngagementScore(crowdData: any, audioData: any): number {
    // Multi-factor engagement scoring
    const energyScore = crowdData.overallEnergy / 100;
    const danceabilityScore = crowdData.danceability / 100;
    const audioQualityScore = audioData.signalQuality;
    const rhythmScore = audioData.rhythmStability;
    
    return (energyScore * 0.3 + danceabilityScore * 0.3 + audioQualityScore * 0.2 + rhythmScore * 0.2);
  }

  generateSyntheticData(count: number) {
    for (let i = 0; i < count; i++) {
      const syntheticAudio = {
        bpm: 120 + Math.random() * 40,
        energy: Math.random() * 100,
        spectralCentroid: 1500 + Math.random() * 3000,
        spectralRolloff: 2000 + Math.random() * 5000,
        zeroCrossingRate: Math.random() * 0.5,
        harmonicComplexity: Math.random(),
        rhythmStability: 0.5 + Math.random() * 0.5,
        signalQuality: 0.7 + Math.random() * 0.3,
        subBass: Math.random() * 100,
        bass: Math.random() * 100,
        lowMid: Math.random() * 100,
        mid: Math.random() * 100,
        highMid: Math.random() * 100,
        presence: Math.random() * 100,
        brilliance: Math.random() * 100
      };

      const syntheticCrowd = {
        totalPeople: Math.floor(50 + Math.random() * 400),
        overallEnergy: Math.random() * 100,
        danceability: Math.random() * 100,
        zones: Array.from({length: 12}, () => ({
          id: Math.random().toString(),
          energyLevel: Math.random() * 100,
          density: Math.random(),
          movement: Math.random()
        }))
      };

      const syntheticEnv = {
        temperature: 18 + Math.random() * 15,
        noiseLevel: 60 + Math.random() * 40,
        venue: ['Club', 'Festival', 'Concert Hall', 'Outdoor'][Math.floor(Math.random() * 4)]
      };

      this.addEntry(syntheticAudio, syntheticCrowd, syntheticEnv);
    }
  }

  exportDataset(format: 'json' | 'csv' = 'json') {
    if (format === 'json') {
      return JSON.stringify(this.datasetEntries, null, 2);
    } else {
      return this.convertToCSV();
    }
  }

  private convertToCSV(): string {
    if (this.datasetEntries.length === 0) return '';

    const headers = [
      'timestamp', 'tempo', 'energy', 'spectralCentroid', 'harmonicComplexity',
      'totalPeople', 'crowdEnergy', 'danceability', 'temperature', 'noiseLevel',
      'engagementScore', 'venue', 'timeOfDay'
    ];

    const rows = this.datasetEntries.map(entry => [
      entry.timestamp,
      entry.audioFeatures.tempo,
      entry.audioFeatures.energy,
      entry.audioFeatures.spectralCentroid,
      entry.audioFeatures.harmonicComplexity,
      entry.crowdMetrics.totalPeople,
      entry.crowdMetrics.energyLevel,
      entry.crowdMetrics.danceability,
      entry.environmentalFactors.temperature,
      entry.environmentalFactors.noiseLevel,
      entry.engagementScore,
      entry.environmentalFactors.venue,
      entry.environmentalFactors.timeOfDay
    ]);

    return [headers, ...rows].map(row => row.join(',')).join('\n');
  }

  getDatasetSize(): number {
    return this.datasetEntries.length;
  }

  clearDataset() {
    this.datasetEntries = [];
  }
}

// Main DJflow Pro Component with All Enhanced Features
const DJflowProEnhanced = () => {
  // Core state
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [energyData, setEnergyData] = useState([]);
  const [isPlaying, setIsPlaying] = useState(true);

  // Enhanced services
  const audioServiceRef = useRef(new EnhancedAudioService());
  const hardwareServiceRef = useRef(new HardwareService());
  const socialServiceRef = useRef(new SocialService());
  const mlServiceRef = useRef(new MLDatasetService());

  // Enhanced state
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [realAudioData, setRealAudioData] = useState(null);
  const [hardwareStatus, setHardwareStatus] = useState({
    midi: false,
    pioneer: false,
    serato: false,
    devices: []
  });
  const [socialMetrics, setSocialMetrics] = useState(null);
  const [mlDatasetSize, setMlDatasetSize] = useState(0);
  const [isCollectingData, setIsCollectingData] = useState(false);

  // Existing state
  const [currentData, setCurrentData] = useState({
    overallEnergy: 87,
    totalPeople: 342,
    avgTemperature: 24.5,
    noiseLevel: 82,
    danceability: 87,
    vibe: 'euphoric',
    zones: [],
    predictions: [],
    recommendations: []
  });

  const [currentTrack, setCurrentTrack] = useState({
    title: "Energy Builder",
    artist: "DJ Pro",
    bpm: 128,
    key: "Am",
    progress: 65
  });

  const [djControls, setDjControls] = useState({
    deck1: null,
    deck2: null,
    crossfader: 50,
    masterVolume: 80,
    midiConnected: true,
    pioneerConnected: true,
    seratoConnected: false
  });

  // Navigation structure
  const navigation = [
    { id: 'dashboard', name: 'Live Dashboard', icon: Home, description: 'Real-time crowd intelligence' },
    { id: 'controls', name: 'DJ Controls', icon: Music, description: 'Professional mixing interface' },
    { id: 'analytics', name: 'Analytics', icon: BarChart3, description: 'Performance insights' },
    { id: 'audio', name: 'Audio Analysis', icon: Mic, description: 'Real-time audio processing' },
    { id: 'hardware', name: 'Hardware', icon: Sliders, description: 'Device connectivity' },
    { id: 'social', name: 'Social Media', icon: Twitter, description: 'Platform integrations' },
    { id: 'dataset', name: 'ML Dataset', icon: Database, description: 'Training data builder' },
    { id: 'mobile', name: 'Mobile App', icon: Smartphone, description: 'Mobile companion' }
  ];

  // Initialize enhanced services
  useEffect(() => {
    const initializeServices = async () => {
      // Initialize hardware service
      const midiSuccess = await hardwareServiceRef.current.initializeMIDI();
      setHardwareStatus(prev => ({
        ...prev,
        midi: midiSuccess,
        pioneer: hardwareServiceRef.current.checkPioneerConnection(),
        serato: hardwareServiceRef.current.checkSeratoConnection(),
        devices: hardwareServiceRef.current.getConnectedDevices()
      }));

      // Initialize social services
      await socialServiceRef.current.connectSpotify();
      await socialServiceRef.current.connectTwitter();
      setSocialMetrics(socialServiceRef.current.getSocialMetrics());

      // Start ML data collection
      mlServiceRef.current.startDataCollection();
      setIsCollectingData(true);
    };

    initializeServices();

    // Update hardware status periodically
    const hardwareInterval = setInterval(() => {
      setHardwareStatus(prev => ({
        ...prev,
        pioneer: hardwareServiceRef.current.checkPioneerConnection(),
        serato: hardwareServiceRef.current.checkSeratoConnection(),
        devices: hardwareServiceRef.current.getConnectedDevices()
      }));
    }, 5000);

    // Update social metrics periodically
    const socialInterval = setInterval(() => {
      setSocialMetrics(socialServiceRef.current.getSocialMetrics());
    }, 10000);

    return () => {
      clearInterval(hardwareInterval);
      clearInterval(socialInterval);
    };
  }, []);

  // Enhanced audio handling
  const enableAudio = async () => {
    const success = await audioServiceRef.current.initialize();
    setAudioEnabled(success);
    
    if (success) {
      const audioInterval = setInterval(() => {
        const audioData = audioServiceRef.current.getAdvancedAudioData();
        setRealAudioData(audioData);
        
        // Update energy based on real audio
        if (audioData.energy > 0) {
          setCurrentData(prev => ({
            ...prev,
            overallEnergy: Math.min(95, Math.max(5, audioData.energy)),
            noiseLevel: Math.min(120, Math.max(30, audioData.volume)),
            danceability: Math.min(100, Math.max(0, (audioData.bass + audioData.mid) / 2))
          }));
        }

        // Add to ML dataset
        if (isCollectingData) {
          mlServiceRef.current.addEntry(audioData, currentData, {
            temperature: currentData.avgTemperature,
            noiseLevel: currentData.noiseLevel,
            venue: 'Live Club'
          });
          setMlDatasetSize(mlServiceRef.current.getDatasetSize());
        }
      }, 100);

      (window as any).audioInterval = audioInterval;
    }
  };

  const disableAudio = () => {
    audioServiceRef.current.stop();
    setAudioEnabled(false);
    setRealAudioData(null);
    if ((window as any).audioInterval) {
      clearInterval((window as any).audioInterval);
    }
  };

  // Enhanced data generation
  useEffect(() => {
    const generateData = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString();
      
      let energy;
      if (realAudioData && audioEnabled) {
        energy = Math.max(5, Math.min(95, realAudioData.energy));
      } else {
        const time = Date.now() / 1000;
        energy = Math.max(5, Math.min(95, 45 + Math.sin(time / 120) * 25 + Math.sin(time / 300) * 15 + (Math.random() - 0.5) * 12));
      }

      // Enhanced zone data with real audio influence
      const zones = Array.from({ length: 12 }, (_, i) => {
        const row = Math.floor(i / 4);
        const col = i % 4;
        const distanceFromCenter = Math.sqrt(Math.pow(col - 1.5, 2) + Math.pow(row - 1, 2));
        const centerBonus = Math.max(0, (2 - distanceFromCenter) * 8);
        
        // Real audio influence on zones
        let audioInfluence = 0;
        if (realAudioData && audioEnabled) {
          audioInfluence = (realAudioData.bass + realAudioData.mid) / 2 * 0.3;
        }
        
        const zoneEnergy = Math.max(0, Math.min(100, energy + (Math.random() - 0.5) * 25 + centerBonus + audioInfluence));
        
        return {
          id: `zone_${row}_${col}`,
          energyLevel: Math.round(zoneEnergy * 10) / 10,
          density: Math.round((0.2 + Math.random() * 0.7) * 100) / 100,
          movement: Math.round((0.3 + (zoneEnergy / 100) * 0.7) * 100) / 100,
          crowdCount: Math.round(15 + (zoneEnergy / 100) * 50),
          temperature: Math.round((22 + zoneEnergy / 10) * 10) / 10,
          safety: Math.random() > 0.95 ? 'alert' : 'safe',
          audioResponse: realAudioData ? Math.round((realAudioData.bass + realAudioData.mid) / 2) : 0
        };
      });

      // AI Predictions enhanced with real audio data
      const predictions = [
        {
          timeOffset: 15,
          predictedEnergy: Math.max(0, Math.min(100, energy + (Math.random() - 0.3) * 20)),
          confidence: realAudioData ? 0.95 : 0.85,
          trend: energy > 70 ? 'peak_incoming' : energy < 30 ? 'building' : 'stable',
          audioFactor: realAudioData?.rhythmStability || 0.7
        },
        {
          timeOffset: 30,
          predictedEnergy: Math.max(0, Math.min(100, energy + (Math.random() - 0.2) * 25)),
          confidence: realAudioData ? 0.90 : 0.80,
          trend: 'maintain',
          audioFactor: realAudioData?.harmonicComplexity || 0.6
        },
        {
          timeOffset: 60,
          predictedEnergy: Math.max(0, Math.min(100, energy + (Math.random() - 0.1) * 30)),
          confidence: realAudioData ? 0.85 : 0.73,
          trend: 'drop_opportunity',
          audioFactor: realAudioData?.spectralCentroid ? realAudioData.spectralCentroid / 5000 : 0.5
        }
      ];

      // Enhanced track recommendations based on real audio analysis
      const sampleTracks = [
        { 
          title: "Peak Destroyer", 
          artist: "Bass King", 
          bpm: 130, 
          key: "Gm", 
          energy: 9, 
          score: realAudioData ? Math.min(0.98, 0.85 + realAudioData.harmonicComplexity * 0.15) : 0.94,
          reasoning: realAudioData ? `Perfect harmonic match (${(realAudioData.harmonicComplexity * 100).toFixed(0)}%)` : "Perfect for peak energy moment",
          audioMatch: realAudioData?.spectralCentroid || 2500
        },
        { 
          title: "Smooth Operator", 
          artist: "Groove Master", 
          bpm: 124, 
          key: "F", 
          energy: 6, 
          score: realAudioData ? Math.min(0.95, 0.80 + realAudioData.rhythmStability * 0.15) : 0.87,
          reasoning: realAudioData ? `Rhythm stability match (${(realAudioData.rhythmStability * 100).toFixed(0)}%)` : "Ideal transition track",
          audioMatch: realAudioData?.spectralRolloff || 3000
        },
        { 
          title: "Energy Surge", 
          artist: "Electric DJ", 
          bpm: 132, 
          key: "C", 
          energy: 8, 
          score: realAudioData ? Math.min(0.96, 0.82 + (realAudioData.energy / 100) * 0.14) : 0.91,
          reasoning: realAudioData ? `Energy level sync (${realAudioData.energy}%)` : "Great for building energy",
          audioMatch: realAudioData?.dynamicRange || 50
        }
      ];

      const newData = {
        time: timeStr,
        energy: Math.round(energy * 10) / 10,
        people: Math.round(180 + (energy / 95) * 240 + (Math.random() - 0.5) * 40),
        temperature: Math.round((22 + (energy / 15) + (Math.random() - 0.5) * 2) * 10) / 10,
        noise: realAudioData && audioEnabled ? Math.min(120, Math.max(30, realAudioData.volume)) : Math.round(65 + (energy / 3) + (Math.random() - 0.5) * 8),
        danceability: Math.round((energy + Math.random() * 20) * 10) / 10,
        vibe: energy > 80 ? 'euphoric' : energy > 60 ? 'energetic' : energy > 40 ? 'building' : 'chill',
        audioQuality: realAudioData?.signalQuality || 0,
        timestamp: Date.now()
      };

      setCurrentData({
        overallEnergy: newData.energy,
        totalPeople: newData.people,
        avgTemperature: newData.temperature,
        noiseLevel: newData.noise,
        danceability: newData.danceability,
        vibe: newData.vibe,
        zones,
        predictions,
        recommendations: sampleTracks
      });

      setEnergyData(prev => {
        const updated = [...prev, newData];
        return updated.slice(-30);
      });

      setCurrentTrack(prev => ({
        ...prev,
        progress: (prev.progress + 1) % 100,
        bpm: realAudioData?.bpm || prev.bpm
      }));
    };

    generateData();
    const interval = setInterval(generateData, 2000);
    return () => clearInterval(interval);
  }, [realAudioData, audioEnabled, isCollectingData]);

  // Utility functions
  const getVibeEmoji = (vibe) => {
    switch(vibe) {
      case 'euphoric': return '🔥';
      case 'energetic': return '⚡';
      case 'building': return '📈';
      default: return '🎵';
    }
  };

  const energyColor = currentData.overallEnergy > 80 ? '#10B981' : 
                     currentData.overallEnergy > 60 ? '#F59E0B' : 
                     currentData.overallEnergy > 40 ? '#3B82F6' : '#EF4444';

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7c7c', '#8dd1e1'];

  // ML Dataset functions
  const generateMLData = (count) => {
    mlServiceRef.current.generateSyntheticData(count);
    setMlDatasetSize(mlServiceRef.current.getDatasetSize());
  };

  const exportMLDataset = (format) => {
    const data = mlServiceRef.current.exportDataset(format);
    const blob = new Blob([data], { 
      type: format === 'json' ? 'application/json' : 'text/csv' 
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `djflow-ml-dataset-${Date.now()}.${format}`;
    link.click();
  };

  // Render content sections
  const renderContent = () => {
    switch(activeSection) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            {/* Enhanced Header with Real Audio Status */}
            <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-6">
                  <div className="text-5xl">🎧</div>
                  <div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                      DJflow Pro Enhanced
                    </h1>
                    <p className="text-gray-400 text-lg">AI-Powered Crowd Intelligence + Real Audio</p>
                    {audioEnabled && (
                      <div className="flex items-center gap-2 mt-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-green-400 text-sm font-semibold">Real Audio Analysis Active</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="bg-gray-800 p-4 rounded-xl border border-gray-600">
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                      >
                        {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                      </button>
                      <div className="text-sm">
                        <div className="font-semibold text-white">{currentTrack.title}</div>
                        <div className="text-gray-400">{currentTrack.artist}</div>
                        <div className="text-xs text-gray-500">{currentTrack.bpm} BPM • {currentTrack.key}</div>
                      </div>
                    </div>
                    <div className="mt-2 w-32 bg-gray-700 rounded-full h-1">
                      <div 
                        className="h-1 bg-blue-400 rounded-full transition-all duration-1000"
                        style={{width: `${currentTrack.progress}%`}}
                      />
                    </div>
                  </div>
                  
                  <button
                    onClick={audioEnabled ? disableAudio : enableAudio}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-colors ${
                      audioEnabled 
                        ? 'bg-green-900 text-green-400 hover:bg-green-800' 
                        : 'bg-blue-900 text-blue-400 hover:bg-blue-800'
                    }`}
                  >
                    {audioEnabled ? <MicOff size={16} /> : <Mic size={16} />}
                    {audioEnabled ? 'Disable Audio' : 'Enable Real Audio'}
                  </button>
                  
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-900 text-green-400">
                    <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>
                    <span className="font-semibold">LIVE</span>
                  </div>
                </div>
              </div>

              {/* Real Audio Visualization */}
              {audioEnabled && realAudioData && (
                <div className="mb-6 p-4 bg-gray-800/50 rounded-lg border border-green-500/20">
                  <h4 className="text-sm font-semibold mb-3 text-green-400">🎤 Advanced Real-Time Audio Analysis</h4>
                  
                  {/* Frequency Bands */}
                  <div className="grid grid-cols-3 md:grid-cols-7 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-red-400">{realAudioData.subBass}</div>
                      <div className="text-xs text-gray-400">Sub-Bass</div>
                      <div className="text-xs text-gray-500">20-60Hz</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-orange-400">{realAudioData.bass}</div>
                      <div className="text-xs text-gray-400">Bass</div>
                      <div className="text-xs text-gray-500">60-250Hz</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-yellow-400">{realAudioData.lowMid}</div>
                      <div className="text-xs text-gray-400">Low-Mid</div>
                      <div className="text-xs text-gray-500">250-500Hz</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-400">{realAudioData.mid}</div>
                      <div className="text-xs text-gray-400">Mid</div>
                      <div className="text-xs text-gray-500">500-2kHz</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-400">{realAudioData.highMid}</div>
                      <div className="text-xs text-gray-400">High-Mid</div>
                      <div className="text-xs text-gray-500">2-4kHz</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-400">{realAudioData.presence}</div>
                      <div className="text-xs text-gray-400">Presence</div>
                      <div className="text-xs text-gray-500">4-6kHz</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-pink-400">{realAudioData.brilliance}</div>
                      <div className="text-xs text-gray-400">Brilliance</div>
                      <div className="text-xs text-gray-500">6-20kHz</div>
                    </div>
                  </div>

                  {/* Advanced Audio Features */}
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-cyan-400">{realAudioData.spectralCentroid}</div>
                      <div className="text-xs text-gray-400">Spectral Centroid</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-indigo-400">{realAudioData.spectralRolloff}</div>
                      <div className="text-xs text-gray-400">Spectral Rolloff</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-emerald-400">{realAudioData.harmonicComplexity}</div>
                      <div className="text-xs text-gray-400">Harmonic Complex</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-rose-400">{realAudioData.rhythmStability}</div>
                      <div className="text-xs text-gray-400">Rhythm Stability</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-amber-400">{realAudioData.bpm}</div>
                      <div className="text-xs text-gray-400">Detected BPM</div>
                    </div>
                  </div>
                  
                  {/* Real-time Spectrum */}
                  <div className="mb-4">
                    <div className="text-sm font-semibold mb-2 text-green-400">Live Frequency Spectrum</div>
                    <div className="flex items-end gap-1 h-20 bg-gray-900 rounded p-2">
                      {realAudioData.frequency.map((value, i) => (
                        <div
                          key={i}
                          className="bg-gradient-to-t from-green-500 via-blue-500 to-purple-400 w-1 rounded-t transition-all duration-75"
                          style={{ height: `${(value / 255) * 100}%` }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Waveform */}
                  <div>
                    <div className="text-sm font-semibold mb-2 text-green-400">Live Waveform</div>
                    <div className="flex items-center justify-center h-16 bg-gray-900 rounded p-2">
                      {realAudioData.waveform.slice(0, 128).map((value, i) => (
                        <div
                          key={i}
                          className="bg-green-400 w-1"
                          style={{ 
                            height: `${Math.abs((value - 128) / 128) * 100}%`,
                            marginTop: value < 128 ? `${((128 - value) / 128) * 50}%` : '0'
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Enhanced Metrics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="bg-gray-800 p-4 rounded-xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse"></div>
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="text-yellow-400" size={20} />
                    <h3 className="text-lg font-semibold text-gray-300">Energy</h3>
                  </div>
                  <div className="text-3xl font-bold mb-2" style={{color: energyColor}}>
                    {currentData.overallEnergy}%
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{getVibeEmoji(currentData.vibe)}</span>
                    <span className="text-sm font-semibold capitalize">{currentData.vibe}</span>
                  </div>
                  {audioEnabled && realAudioData && (
                    <div className="text-xs text-green-400 mt-1">
                      Audio: {realAudioData.signalQuality > 0.7 ? 'Excellent' : 'Good'}
                    </div>
                  )}
                </div>

                <div className="bg-gray-800 p-4 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="text-blue-400" size={20} />
                    <h3 className="text-lg font-semibold text-gray-300">People</h3>
                  </div>
                  <div className="text-3xl font-bold text-blue-400">
                    {currentData.totalPeople.toLocaleString()}
                  </div>
                  <p className="text-sm text-gray-400">Active dancers</p>
                </div>

                <div className="bg-gray-800 p-4 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Thermometer className="text-orange-400" size={20} />
                    <h3 className="text-lg font-semibold text-gray-300">Temp</h3>
                  </div>
                  <div className="text-3xl font-bold text-orange-400">
                    {currentData.avgTemperature}°C
                  </div>
                  <p className="text-sm text-gray-400">Venue avg</p>
                </div>

                <div className="bg-gray-800 p-4 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Volume2 className="text-purple-400" size={20} />
                    <h3 className="text-lg font-semibold text-gray-300">Sound</h3>
                  </div>
                  <div className="text-3xl font-bold text-purple-400">
                    {currentData.noiseLevel} dB
                  </div>
                  <p className="text-sm text-gray-400">
                    {audioEnabled ? 'Live Audio' : 'Estimated'}
                  </p>
                </div>

                <div className="bg-gray-800 p-4 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="text-pink-400" size={20} />
                    <h3 className="text-lg font-semibold text-gray-300">Dance</h3>
                  </div>
                  <div className="text-3xl font-bold text-pink-400">
                    {currentData.danceability}%
                  </div>
                  <p className="text-sm text-gray-400">Movement</p>
                </div>
              </div>
            </div>

            {/* Enhanced AI Predictions and Recommendations */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="text-green-400" size={20} />
                  Enhanced AI Predictions
                  {audioEnabled && <span className="text-xs bg-green-900 text-green-400 px-2 py-1 rounded">Audio-Enhanced</span>}
                </h3>
                <div className="space-y-4">
                  {currentData.predictions.map((pred, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                      <div>
                        <div className="text-sm text-gray-400">+{pred.timeOffset}s</div>
                        <div className="font-semibold">{pred.predictedEnergy}%</div>
                        {audioEnabled && (
                          <div className="text-xs text-blue-400">Audio Factor: {(pred.audioFactor * 100).toFixed(0)}%</div>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-green-400">{Math.round(pred.confidence * 100)}%</div>
                        <div className="text-xs text-gray-500 capitalize">{pred.trend}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                <h3 className="text-xl font-semibold mb-4">🎵 Smart Track Recommendations</h3>
                <div className="space-y-3">
                  {currentData.recommendations.map((track, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg hover:bg-gray-700/50 transition-colors cursor-pointer">
                      <div className="flex-1">
                        <div className="font-semibold text-white">{track.title}</div>
                        <div className="text-sm text-gray-400">{track.artist} • {track.bpm} BPM • {track.key}</div>
                        <div className="text-xs text-gray-500 mt-1">{track.reasoning}</div>
                        {audioEnabled && (
                          <div className="text-xs text-blue-400 mt-1">
                            Audio Match: {track.audioMatch}
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-400">{Math.round(track.score * 100)}%</div>
                        {audioEnabled && <div className="text-xs text-green-400">AI Enhanced</div>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Enhanced Zone Intelligence with Audio Response */}
            <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                🗺️ Live Zone Intelligence
                <span className="text-sm text-gray-400">Audio-responsive crowd analytics</span>
                {audioEnabled && <span className="text-xs bg-blue-900 text-blue-400 px-2 py-1 rounded">Real Audio</span>}
              </h3>
              <div className="grid grid-cols-4 gap-3 max-w-4xl mx-auto">
                {currentData.zones.map((zone, index) => (
                  <div
                    key={zone.id}
                    className="aspect-square rounded-lg border-2 border-gray-600 p-4 cursor-pointer transition-all duration-500 hover:scale-105 hover:border-white relative overflow-hidden group"
                    style={{
                      backgroundColor: `rgba(${
                        zone.energyLevel > 70 ? '16, 185, 129' :
                        zone.energyLevel > 40 ? '245, 158, 11' : '239, 68, 68'
                      }, ${Math.max(0.3, zone.energyLevel / 100)})`
                    }}
                  >
                    {zone.safety === 'alert' && (
                      <div className="absolute top-1 right-1">
                        <AlertTriangle size={16} className="text-red-400 animate-pulse" />
                      </div>
                    )}
                    
                    {audioEnabled && zone.audioResponse > 60 && (
                      <div className="absolute top-1 left-1">
                        <Volume2 size={12} className="text-green-400" />
                      </div>
                    )}
                    
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <div className="relative z-10">
                      <div className="text-xs font-semibold text-white mb-1">
                        Zone {Math.floor(index / 4) + 1}-{(index % 4) + 1}
                      </div>
                      <div className="text-xl font-bold text-white">
                        {Math.round(zone.energyLevel)}%
                      </div>
                      <div className="text-xs text-white/80">
                        {zone.crowdCount} people
                      </div>
                      <div className="text-xs text-white/60 mt-1">
                        Movement: {Math.round(zone.movement * 100)}%
                      </div>
                      {audioEnabled && (
                        <div className="text-xs text-green-400 mt-1">
                          Audio: {zone.audioResponse}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Real-time Charts with Audio Data */}
            <div className="bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
              <h3 className="text-xl font-semibold mb-4">📈 Energy Trend (60s) {audioEnabled && '+ Audio Quality'}</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={energyData}>
                  <defs>
                    <linearGradient id="energyGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.1}/>
                    </linearGradient>
                    {audioEnabled && (
                      <linearGradient id="audioGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.1}/>
                      </linearGradient>
                    )}
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="time" stroke="#9CA3AF" fontSize={12} />
                  <YAxis stroke="#9CA3AF" fontSize={12} domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#F3F4F6'
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="energy"
                    stroke="#10B981"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#energyG