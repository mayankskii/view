/* Strategic Leadership Playbook - Client Interactive JavaScript */

document.addEventListener("DOMContentLoaded", function() {
    // Initialize Vis.js Dynamic Network Diagram if container exists
    var container = document.getElementById('network-container');
    if (container && typeof vis !== 'undefined') {
        var data = {
            nodes: new vis.DataSet([
                {id: 1, label: 'Game Theory Core', group: 'core', shape: 'ellipse', color: '#4f46e5'},
                {id: 2, label: 'Chess (Zugzwang)', group: 'game', color: '#6366f1'},
                {id: 3, label: 'Poker (EV & Bayesian)', group: 'game', color: '#6366f1'},
                {id: 4, label: 'Go (Influence/Tenuki)', group: 'game', color: '#6366f1'},
                {id: 5, label: 'StarCraft (RTS/Macro)', group: 'game', color: '#6366f1'},
                {id: 6, label: 'Diplomacy (Alliances)', group: 'game', color: '#6366f1'},
                {id: 7, label: 'Overcooked (Pipelines)', group: 'game', color: '#6366f1'},
                {id: 10, label: 'WSJF Prioritization', group: 'tactic', color: '#10b981'},
                {id: 11, label: 'BLUF Communication', group: 'tactic', color: '#10b981'},
                {id: 12, label: 'Git Provenance', group: 'tactic', color: '#10b981'},
                {id: 13, label: 'Micro-DoD', group: 'tactic', color: '#10b981'},
                {id: 14, label: 'Tilt Cooldown Protocol', group: 'tactic', color: '#10b981'},
                {id: 15, label: 'Promotion Dossier & BATNA', group: 'tactic', color: '#10b981'},
                {id: 16, label: 'Peer-to-Boss Reset', group: 'tactic', color: '#10b981'},
                {id: 17, label: 'Poisoned Chalice Audit', group: 'tactic', color: '#10b981'},
                {id: 18, label: 'Bureaucracy Opt-Out Clause', group: 'tactic', color: '#10b981'},
                {id: 20, label: 'Executive Leadership Mastery', group: 'outcome', shape: 'diamond', color: '#f59e0b'}
            ]),
            edges: new vis.DataSet([
                {from: 1, to: 2}, {from: 1, to: 3}, {from: 1, to: 4}, {from: 1, to: 5}, {from: 1, to: 6}, {from: 1, to: 7},
                {from: 3, to: 14}, {from: 4, to: 10}, {from: 5, to: 10}, {from: 2, to: 12}, {from: 7, to: 13}, {from: 6, to: 11},
                {from: 3, to: 15}, {from: 2, to: 16}, {from: 3, to: 17}, {from: 7, to: 18},
                {from: 10, to: 20}, {from: 11, to: 20}, {from: 12, to: 20}, {from: 13, to: 20}, {from: 14, to: 20}, {from: 15, to: 20}, {from: 16, to: 20}, {from: 17, to: 20}, {from: 18, to: 20}
            ])
        };
        var options = {
            nodes: {
                font: { color: '#ffffff', face: 'Inter', size: 14, weight: 'bold' },
                borderWidth: 2,
                shadow: true
            },
            physics: {
                solver: 'forceAtlas2Based',
                forceAtlas2Based: { gravitationalConstant: -60, centralGravity: 0.01, springLength: 110 }
            }
        };
        var network = new vis.Network(container, data, options);
    }
});
