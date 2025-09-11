// AE Script Generator - Main Application Logic
class AEScriptGenerator {
    constructor() {
        this.workflowItems = [];
        this.selectedItem = null;
        this.draggedElement = null;
        this.nextNodeId = 1;
        
        // Load application data
        this.appData = {
            "categories": {
                "layer_management": {
                    "name": "Layer Management",
                    "description": "Organize, rename, and manage layers efficiently",
                    "icon": "📋",
                    "templates": [
                        {
                            "id": "organize_layers",
                            "name": "Organize & Color Code Layers",
                            "description": "Automatically organize layers by type and apply color coding",
                            "parameters": [
                                {"name": "text_color", "type": "select", "options": ["Purple", "Blue", "Green", "Red"], "default": "Purple", "label": "Text Layer Color"},
                                {"name": "add_prefix", "type": "checkbox", "default": true, "label": "Add type prefix to names"},
                                {"name": "sort_by_type", "type": "checkbox", "default": true, "label": "Sort layers by type"}
                            ]
                        },
                        {
                            "id": "rename_layers",
                            "name": "Batch Rename Layers",
                            "description": "Rename multiple layers with custom patterns",
                            "parameters": [
                                {"name": "prefix", "type": "text", "default": "Layer", "label": "Prefix"},
                                {"name": "numbering", "type": "select", "options": ["01, 02, 03", "1, 2, 3", "A, B, C"], "default": "01, 02, 03", "label": "Numbering Style"},
                                {"name": "replace_spaces", "type": "checkbox", "default": true, "label": "Replace spaces with underscores"}
                            ]
                        }
                    ]
                },
                "text_animation": {
                    "name": "Text Animation",
                    "description": "Create animated text sequences and lower thirds",
                    "icon": "📝",
                    "templates": [
                        {
                            "id": "text_sequence",
                            "name": "Animated Text Sequence",
                            "description": "Create multiple text layers with staggered animations",
                            "parameters": [
                                {"name": "text_lines", "type": "textarea", "default": "Line 1\nLine 2\nLine 3", "label": "Text Lines (one per line)"},
                                {"name": "font_size", "type": "number", "default": 72, "min": 12, "max": 200, "label": "Font Size"},
                                {"name": "animation_type", "type": "select", "options": ["Fade In", "Scale In", "Slide In", "Typewriter"], "default": "Fade In", "label": "Animation Type"},
                                {"name": "stagger_time", "type": "number", "default": 0.3, "min": 0.1, "max": 2.0, "step": 0.1, "label": "Stagger Time (seconds)"}
                            ]
                        },
                        {
                            "id": "lower_third",
                            "name": "Lower Third Generator",
                            "description": "Generate animated lower third graphics",
                            "parameters": [
                                {"name": "title_text", "type": "text", "default": "TITLE TEXT", "label": "Title"},
                                {"name": "subtitle_text", "type": "text", "default": "Subtitle text", "label": "Subtitle"},
                                {"name": "bg_color", "type": "color", "default": "#3498db", "label": "Background Color"},
                                {"name": "animation_duration", "type": "number", "default": 0.8, "min": 0.2, "max": 3.0, "step": 0.1, "label": "Animation Duration"}
                            ]
                        }
                    ]
                },
                "effects_automation": {
                    "name": "Effects & Animation",
                    "description": "Apply effects and expressions automatically",
                    "icon": "⚡",
                    "templates": [
                        {
                            "id": "apply_expressions",
                            "name": "Expression Applier",
                            "description": "Apply common expressions to selected properties",
                            "parameters": [
                                {"name": "expression_type", "type": "select", "options": ["Wiggle", "Bounce", "Loop", "Random", "Time-based"], "default": "Wiggle", "label": "Expression Type"},
                                {"name": "frequency", "type": "number", "default": 5, "min": 0.1, "max": 20, "step": 0.1, "label": "Frequency"},
                                {"name": "amplitude", "type": "number", "default": 30, "min": 1, "max": 500, "label": "Amplitude"}
                            ]
                        },
                        {
                            "id": "fade_animation",
                            "name": "Fade In/Out Animation",
                            "description": "Add fade animations to selected layers",
                            "parameters": [
                                {"name": "fade_in_duration", "type": "number", "default": 0.5, "min": 0.1, "max": 5.0, "step": 0.1, "label": "Fade In Duration"},
                                {"name": "fade_out_duration", "type": "number", "default": 0.5, "min": 0.1, "max": 5.0, "step": 0.1, "label": "Fade Out Duration"},
                                {"name": "easing", "type": "select", "options": ["Ease In Out", "Ease In", "Ease Out", "Linear"], "default": "Ease In Out", "label": "Easing Type"}
                            ]
                        }
                    ]
                },
                "composition_tools": {
                    "name": "Composition Tools",
                    "description": "Create and manage compositions efficiently",
                    "icon": "🎬",
                    "templates": [
                        {
                            "id": "batch_comps",
                            "name": "Batch Composition Creator",
                            "description": "Create multiple compositions from presets",
                            "parameters": [
                                {"name": "preset_type", "type": "select", "options": ["HD 1080p", "HD 720p", "4K", "Square 1080x1080", "Vertical 1080x1920"], "default": "HD 1080p", "label": "Composition Preset"},
                                {"name": "duration", "type": "number", "default": 10, "min": 1, "max": 300, "label": "Duration (seconds)"},
                                {"name": "frame_rate", "type": "select", "options": ["24", "25", "30", "60"], "default": "30", "label": "Frame Rate"},
                                {"name": "comp_names", "type": "textarea", "default": "Main_01\nMain_02\nMain_03", "label": "Composition Names"}
                            ]
                        }
                    ]
                },
                "render_automation": {
                    "name": "Render Automation",
                    "description": "Automate rendering workflows",
                    "icon": "⬇️",
                    "templates": [
                        {
                            "id": "multi_format_render",
                            "name": "Multi-Format Render Setup",
                            "description": "Set up render queue for multiple output formats",
                            "parameters": [
                                {"name": "formats", "type": "multiselect", "options": ["MP4 H.264", "ProRes 422", "PNG Sequence", "MOV", "AVI"], "default": ["MP4 H.264", "ProRes 422"], "label": "Output Formats"},
                                {"name": "output_folder", "type": "text", "default": "~/Desktop/Renders", "label": "Output Folder"},
                                {"name": "start_render", "type": "checkbox", "default": false, "label": "Start rendering immediately"}
                            ]
                        }
                    ]
                },
                "workflow_optimization": {
                    "name": "Workflow Optimization",
                    "description": "Streamline your After Effects workflow",
                    "icon": "⚙️",
                    "templates": [
                        {
                            "id": "project_cleanup",
                            "name": "Project Cleanup",
                            "description": "Organize project items into folders and remove unused items",
                            "parameters": [
                                {"name": "create_folders", "type": "checkbox", "default": true, "label": "Create organizational folders"},
                                {"name": "move_unused", "type": "checkbox", "default": true, "label": "Move unused items to separate folder"},
                                {"name": "delete_unused", "type": "checkbox", "default": false, "label": "Delete unused items (caution!)"}
                            ]
                        }
                    ]
                }
            },
            "workflow_components": {
                "triggers": [
                    {"id": "on_comp_select", "name": "When Composition Selected", "description": "Trigger when a composition is selected", "icon": "🎯"},
                    {"id": "on_layer_select", "name": "When Layer(s) Selected", "description": "Trigger when layer(s) are selected", "icon": "🎯"},
                    {"id": "on_property_select", "name": "When Property Selected", "description": "Trigger when a property is selected", "icon": "🎯"}
                ],
                "actions": [
                    {"id": "create_layer", "name": "Create Layer", "description": "Create a new layer of specified type", "icon": "➕"},
                    {"id": "apply_effect", "name": "Apply Effect", "description": "Apply an effect to selected layers", "icon": "✨"},
                    {"id": "set_keyframe", "name": "Set Keyframe", "description": "Set keyframes for selected properties", "icon": "🔑"},
                    {"id": "duplicate_layer", "name": "Duplicate Layer", "description": "Duplicate selected layers", "icon": "📄"},
                    {"id": "render_comp", "name": "Render Composition", "description": "Add composition to render queue", "icon": "🎬"}
                ],
                "conditions": [
                    {"id": "if_layer_type", "name": "If Layer Type Is", "description": "Check if layer is of specific type", "icon": "❓"},
                    {"id": "if_layer_count", "name": "If Layer Count", "description": "Check number of layers in composition", "icon": "🔢"},
                    {"id": "if_property_exists", "name": "If Property Exists", "description": "Check if specific property exists", "icon": "🔍"}
                ]
            }
        };

        this.codeTemplates = {
            "organize_layers": `function organizeAndColorCodeLayers() {
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert('Please select a composition');
        return;
    }
    
    app.beginUndoGroup('Organize Layers');
    
    var colors = {text: 14, shape: 6, solid: 1, footage: 11, null: 0};
    var textColor = {{text_color}};
    var addPrefix = {{add_prefix}};
    var sortByType = {{sort_by_type}};
    
    for (var i = 1; i <= comp.numLayers; i++) {
        var layer = comp.layer(i);
        
        if (layer instanceof TextLayer) {
            layer.label = colors.text;
            if (addPrefix) {
                layer.name = '[TXT] ' + layer.name.replace(/^\\[\\w+\\] /, '');
            }
        } else if (layer instanceof ShapeLayer) {
            layer.label = colors.shape;
            if (addPrefix) {
                layer.name = '[SHAPE] ' + layer.name.replace(/^\\[\\w+\\] /, '');
            }
        } else if (layer instanceof AVLayer) {
            if (layer.source instanceof FootageItem) {
                layer.label = colors.footage;
                if (addPrefix) {
                    layer.name = '[FOOTAGE] ' + layer.name.replace(/^\\[\\w+\\] /, '');
                }
            } else if (layer.source instanceof CompItem) {
                layer.label = colors.solid;
                if (addPrefix) {
                    layer.name = '[COMP] ' + layer.name.replace(/^\\[\\w+\\] /, '');
                }
            }
        }
    }
    
    app.endUndoGroup();
    alert('Layers organized successfully!');
}

organizeAndColorCodeLayers();`,

            "text_sequence": `function createTextSequence() {
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert('Please select a composition');
        return;
    }
    
    app.beginUndoGroup('Create Text Sequence');
    
    var textLines = '{{text_lines}}'.split('\\n');
    var fontSize = {{font_size}};
    var animationType = '{{animation_type}}';
    var staggerTime = {{stagger_time}};
    
    for (var i = 0; i < textLines.length; i++) {
        if (textLines[i].trim() === '') continue;
        
        var textLayer = comp.layers.addText(textLines[i]);
        var sourceText = textLayer.property('Source Text');
        var textDoc = sourceText.value;
        
        textDoc.fontSize = fontSize;
        textDoc.fillColor = [1, 1, 1];
        textDoc.justification = ParagraphJustification.CENTER_JUSTIFY;
        sourceText.setValue(textDoc);
        
        // Position layers
        textLayer.transform.position.setValue([comp.width/2, 300 + (i * 80)]);
        
        var startTime = i * staggerTime;
        textLayer.startTime = startTime;
        
        // Add animation based on type
        var opacity = textLayer.transform.opacity;
        var scale = textLayer.transform.scale;
        var position = textLayer.transform.position;
        
        switch(animationType) {
            case 'Fade In':
                opacity.setValueAtTime(startTime, 0);
                opacity.setValueAtTime(startTime + 0.5, 100);
                break;
            case 'Scale In':
                scale.setValueAtTime(startTime, [0, 0]);
                scale.setValueAtTime(startTime + 0.5, [100, 100]);
                break;
            case 'Slide In':
                var originalPos = position.value;
                position.setValueAtTime(startTime, [originalPos[0] - 200, originalPos[1]]);
                position.setValueAtTime(startTime + 0.5, originalPos);
                break;
        }
        
        // Apply easing
        for (var prop of [opacity, scale, position]) {
            for (var j = 1; j <= prop.numKeys; j++) {
                var ease = new KeyframeEase(0, 75);
                prop.setTemporalEaseAtKey(j, [ease], [ease]);
            }
        }
    }
    
    app.endUndoGroup();
    alert('Text sequence created with ' + textLines.length + ' layers!');
}

createTextSequence();`,

            "fade_animation": `function applyFadeAnimation() {
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert('Please select a composition');
        return;
    }
    
    var selectedLayers = comp.selectedLayers;
    if (selectedLayers.length === 0) {
        alert('Please select layers to animate');
        return;
    }
    
    app.beginUndoGroup('Apply Fade Animation');
    
    var fadeInDuration = {{fade_in_duration}};
    var fadeOutDuration = {{fade_out_duration}};
    var easing = '{{easing}}';
    
    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];
        var opacity = layer.transform.opacity;
        
        // Clear existing keyframes
        while (opacity.numKeys > 0) {
            opacity.removeKey(1);
        }
        
        // Fade in
        opacity.setValueAtTime(layer.inPoint, 0);
        opacity.setValueAtTime(layer.inPoint + fadeInDuration, 100);
        
        // Fade out
        opacity.setValueAtTime(layer.outPoint - fadeOutDuration, 100);
        opacity.setValueAtTime(layer.outPoint, 0);
        
        // Apply easing
        var easeValue;
        switch(easing) {
            case 'Ease In Out':
                easeValue = new KeyframeEase(0, 75);
                break;
            case 'Ease In':
                easeValue = new KeyframeEase(0, 33);
                break;
            case 'Ease Out':
                easeValue = new KeyframeEase(0, 100);
                break;
            default:
                easeValue = new KeyframeEase(0, 0);
        }
        
        for (var j = 1; j <= opacity.numKeys; j++) {
            opacity.setTemporalEaseAtKey(j, [easeValue], [easeValue]);
        }
    }
    
    app.endUndoGroup();
    alert('Fade animation applied to ' + selectedLayers.length + ' layers!');
}

applyFadeAnimation();`
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.populateTemplateLibrary();
        this.populateWorkflowComponents();
        this.updateWorkflowStatus();
        this.generateCode();
    }

    setupEventListeners() {
        // Canvas drag and drop
        const canvas = document.getElementById('workflowCanvas');
        canvas.addEventListener('dragover', this.handleDragOver.bind(this));
        canvas.addEventListener('drop', this.handleDrop.bind(this));

        // Search functionality
        document.getElementById('templateSearch').addEventListener('input', this.handleSearch.bind(this));

        // Canvas tools
        document.getElementById('zoomIn').addEventListener('click', () => this.zoomCanvas(1.2));
        document.getElementById('zoomOut').addEventListener('click', () => this.zoomCanvas(0.8));
        document.getElementById('fitToScreen').addEventListener('click', this.fitCanvasToScreen.bind(this));

        // Workflow actions
        document.getElementById('clearWorkflow').addEventListener('click', this.clearWorkflow.bind(this));
        document.getElementById('saveWorkflow').addEventListener('click', this.saveWorkflow.bind(this));
        document.getElementById('exportScript').addEventListener('click', this.showExportModal.bind(this));

        // Modal events
        document.getElementById('closeModal').addEventListener('click', this.hideExportModal.bind(this));
        document.getElementById('cancelExport').addEventListener('click', this.hideExportModal.bind(this));
        document.getElementById('downloadScript').addEventListener('click', this.downloadScript.bind(this));

        // Copy code button
        document.getElementById('copyCode').addEventListener('click', this.copyCode.bind(this));

        // Toast close
        document.querySelector('.toast-close').addEventListener('click', this.hideToast.bind(this));
    }

    populateTemplateLibrary() {
        const container = document.getElementById('templateCategories');
        
        Object.values(this.appData.categories).forEach(category => {
            const categoryElement = this.createCategoryElement(category);
            container.appendChild(categoryElement);
        });
    }

    createCategoryElement(category) {
        const section = document.createElement('div');
        section.className = 'category-section';
        
        const header = document.createElement('div');
        header.className = 'category-header';
        header.innerHTML = `
            <div class="category-title">
                <span class="category-icon">${category.icon}</span>
                <span>${category.name}</span>
            </div>
            <span class="category-toggle">▼</span>
        `;
        
        header.addEventListener('click', () => {
            section.classList.toggle('collapsed');
        });
        
        const templateList = document.createElement('div');
        templateList.className = 'template-list';
        
        category.templates.forEach(template => {
            const templateCard = this.createTemplateCard(template);
            templateList.appendChild(templateCard);
        });
        
        section.appendChild(header);
        section.appendChild(templateList);
        
        return section;
    }

    createTemplateCard(template) {
        const card = document.createElement('div');
        card.className = 'template-card';
        card.draggable = true;
        card.dataset.templateId = template.id;
        card.dataset.templateType = 'template';
        
        card.innerHTML = `
            <div class="template-name">${template.name}</div>
            <div class="template-description">${template.description}</div>
        `;
        
        card.addEventListener('dragstart', this.handleDragStart.bind(this));
        card.addEventListener('dragend', this.handleDragEnd.bind(this));
        
        return card;
    }

    populateWorkflowComponents() {
        // Populate triggers
        const triggerContainer = document.getElementById('triggerComponents');
        this.appData.workflow_components.triggers.forEach(component => {
            const item = this.createComponentItem(component, 'trigger');
            triggerContainer.appendChild(item);
        });

        // Populate actions
        const actionContainer = document.getElementById('actionComponents');
        this.appData.workflow_components.actions.forEach(component => {
            const item = this.createComponentItem(component, 'action');
            actionContainer.appendChild(item);
        });

        // Populate conditions
        const conditionContainer = document.getElementById('conditionComponents');
        this.appData.workflow_components.conditions.forEach(component => {
            const item = this.createComponentItem(component, 'condition');
            conditionContainer.appendChild(item);
        });
    }

    createComponentItem(component, type) {
        const item = document.createElement('div');
        item.className = 'component-item';
        item.draggable = true;
        item.dataset.componentId = component.id;
        item.dataset.templateType = type;
        
        item.innerHTML = `${component.icon} ${component.name}`;
        
        item.addEventListener('dragstart', this.handleDragStart.bind(this));
        item.addEventListener('dragend', this.handleDragEnd.bind(this));
        
        return item;
    }

    handleDragStart(e) {
        this.draggedElement = {
            templateId: e.target.dataset.templateId,
            componentId: e.target.dataset.componentId,
            templateType: e.target.dataset.templateType,
            element: e.target
        };
        
        e.target.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'copy';
        e.dataTransfer.setData('text/plain', ''); // Required for some browsers
    }

    handleDragEnd(e) {
        e.target.classList.remove('dragging');
    }

    handleDragOver(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
        
        const canvas = document.getElementById('workflowCanvas');
        canvas.classList.add('drag-over');
    }

    handleDrop(e) {
        e.preventDefault();
        
        const canvas = document.getElementById('workflowCanvas');
        canvas.classList.remove('drag-over');
        
        if (!this.draggedElement) return;
        
        const canvasRect = canvas.getBoundingClientRect();
        const x = Math.max(20, e.clientX - canvasRect.left);
        const y = Math.max(20, e.clientY - canvasRect.top);
        
        this.createWorkflowNode(this.draggedElement, x, y);
        
        this.draggedElement = null;
    }

    createWorkflowNode(draggedData, x, y) {
        const templateId = draggedData.templateId;
        const componentId = draggedData.componentId;
        const templateType = draggedData.templateType;
        
        let nodeData;
        
        if (templateType === 'template') {
            // Find template in categories
            for (const category of Object.values(this.appData.categories)) {
                const template = category.templates.find(t => t.id === templateId);
                if (template) {
                    nodeData = {
                        id: this.nextNodeId++,
                        type: 'template',
                        templateId: templateId,
                        name: template.name,
                        description: template.description,
                        icon: category.icon,
                        parameters: template.parameters || [],
                        parameterValues: this.getDefaultParameterValues(template.parameters || []),
                        x: x,
                        y: y
                    };
                    break;
                }
            }
        } else {
            // Handle workflow components
            const components = this.appData.workflow_components[templateType + 's'] || [];
            const component = components.find(c => c.id === componentId);
            
            if (component) {
                nodeData = {
                    id: this.nextNodeId++,
                    type: templateType,
                    componentId: componentId,
                    name: component.name,
                    description: component.description,
                    icon: component.icon,
                    parameters: this.getComponentParameters(component, templateType),
                    parameterValues: this.getDefaultParameterValues(this.getComponentParameters(component, templateType)),
                    x: x,
                    y: y
                };
            }
        }
        
        if (nodeData) {
            this.workflowItems.push(nodeData);
            this.renderWorkflowNode(nodeData);
            this.updateWorkflowStatus();
            this.generateCode();
            this.hidePlaceholder();
            
            // Auto-select the newly created node
            setTimeout(() => {
                this.selectNode(nodeData.id);
            }, 100);
        }
    }

    getComponentParameters(component, type) {
        // Define parameters for different component types
        const parameterMap = {
            'on_comp_select': [],
            'on_layer_select': [],
            'on_property_select': [],
            'create_layer': [
                {name: 'layer_type', type: 'select', options: ['Text', 'Solid', 'Shape', 'Null'], default: 'Text', label: 'Layer Type'},
                {name: 'layer_name', type: 'text', default: 'New Layer', label: 'Layer Name'}
            ],
            'apply_effect': [
                {name: 'effect_name', type: 'select', options: ['Drop Shadow', 'Glow', 'Blur', 'Color Correction'], default: 'Drop Shadow', label: 'Effect'},
                {name: 'intensity', type: 'number', default: 50, min: 0, max: 100, label: 'Intensity'}
            ],
            'set_keyframe': [
                {name: 'property', type: 'select', options: ['Position', 'Scale', 'Rotation', 'Opacity'], default: 'Position', label: 'Property'},
                {name: 'value', type: 'text', default: '[0,0]', label: 'Value'}
            ],
            'duplicate_layer': [
                {name: 'copies', type: 'number', default: 1, min: 1, max: 10, label: 'Number of Copies'}
            ],
            'render_comp': [
                {name: 'output_format', type: 'select', options: ['MP4', 'MOV', 'PNG Sequence'], default: 'MP4', label: 'Output Format'}
            ],
            'if_layer_type': [
                {name: 'layer_type', type: 'select', options: ['Text', 'Shape', 'Solid', 'Footage'], default: 'Text', label: 'Layer Type to Check'}
            ],
            'if_layer_count': [
                {name: 'comparison', type: 'select', options: ['Greater than', 'Less than', 'Equal to'], default: 'Greater than', label: 'Comparison'},
                {name: 'count', type: 'number', default: 1, min: 0, label: 'Layer Count'}
            ],
            'if_property_exists': [
                {name: 'property_name', type: 'text', default: 'Transform', label: 'Property Name'}
            ]
        };
        
        return parameterMap[component.id] || [];
    }

    getDefaultParameterValues(parameters) {
        const values = {};
        parameters.forEach(param => {
            values[param.name] = param.default;
        });
        return values;
    }

    renderWorkflowNode(nodeData) {
        const canvas = document.getElementById('workflowCanvas');
        
        const node = document.createElement('div');
        node.className = 'workflow-node';
        node.dataset.nodeId = nodeData.id;
        node.style.left = nodeData.x + 'px';
        node.style.top = nodeData.y + 'px';
        node.style.position = 'absolute';
        
        node.innerHTML = `
            <div class="node-header">
                <span class="node-icon">${nodeData.icon}</span>
                <span class="node-title">${nodeData.name}</span>
            </div>
            <div class="node-description">${nodeData.description}</div>
            <div class="node-status">
                <span class="status status--success">Ready</span>
                <div class="node-actions">
                    <button class="node-action-btn" data-action="edit">⚙️</button>
                    <button class="node-action-btn" data-action="delete">🗑️</button>
                </div>
            </div>
        `;
        
        // Add event listeners
        node.addEventListener('click', (e) => {
            if (e.target.classList.contains('node-action-btn')) {
                const action = e.target.dataset.action;
                if (action === 'edit') {
                    this.editNode(nodeData.id);
                } else if (action === 'delete') {
                    this.deleteNode(nodeData.id);
                }
                return;
            }
            this.selectNode(nodeData.id);
        });
        
        // Make draggable
        let isDragging = false;
        let dragOffset = {x: 0, y: 0};
        
        node.addEventListener('mousedown', (e) => {
            if (e.target.classList.contains('node-action-btn')) return;
            
            isDragging = true;
            const rect = node.getBoundingClientRect();
            dragOffset.x = e.clientX - rect.left;
            dragOffset.y = e.clientY - rect.top;
            
            node.style.zIndex = '1000';
            e.preventDefault();
        });
        
        document.addEventListener('mousemove', (e) => {
            if (!isDragging || node.dataset.nodeId !== String(nodeData.id)) return;
            
            const canvasRect = canvas.getBoundingClientRect();
            const newX = Math.max(0, e.clientX - canvasRect.left - dragOffset.x);
            const newY = Math.max(0, e.clientY - canvasRect.top - dragOffset.y);
            
            node.style.left = newX + 'px';
            node.style.top = newY + 'px';
            
            // Update node data
            nodeData.x = newX;
            nodeData.y = newY;
        });
        
        document.addEventListener('mouseup', () => {
            if (isDragging && node.dataset.nodeId === String(nodeData.id)) {
                isDragging = false;
                node.style.zIndex = '';
            }
        });
        
        canvas.appendChild(node);
    }

    selectNode(nodeId) {
        // Remove previous selection
        document.querySelectorAll('.workflow-node.selected').forEach(node => {
            node.classList.remove('selected');
        });
        
        // Select new node
        const nodeElement = document.querySelector(`[data-node-id="${nodeId}"]`);
        if (nodeElement) {
            nodeElement.classList.add('selected');
        }
        
        this.selectedItem = this.workflowItems.find(item => item.id === nodeId);
        this.updatePropertiesPanel();
    }

    updatePropertiesPanel() {
        const content = document.getElementById('propertiesContent');
        
        if (!this.selectedItem || !this.selectedItem.parameters || this.selectedItem.parameters.length === 0) {
            content.innerHTML = `
                <div class="no-selection">
                    <div class="no-selection-icon">👆</div>
                    <p>Select a workflow item to edit its properties</p>
                    ${this.selectedItem ? '<p><small>This item has no configurable parameters</small></p>' : ''}
                </div>
            `;
            return;
        }
        
        const form = document.createElement('form');
        form.className = 'property-form';
        
        // Add node title
        const titleDiv = document.createElement('div');
        titleDiv.innerHTML = `<h4 style="margin: 0 0 16px 0; color: var(--color-text);">${this.selectedItem.name}</h4>`;
        form.appendChild(titleDiv);
        
        this.selectedItem.parameters.forEach(param => {
            const group = document.createElement('div');
            group.className = 'property-group';
            
            const label = document.createElement('label');
            label.className = 'form-label';
            label.textContent = param.label;
            
            const input = this.createParameterInput(param);
            
            group.appendChild(label);
            group.appendChild(input);
            form.appendChild(group);
        });
        
        content.innerHTML = '';
        content.appendChild(form);
    }

    createParameterInput(param) {
        const currentValue = this.selectedItem.parameterValues[param.name];
        
        switch (param.type) {
            case 'text':
                const textInput = document.createElement('input');
                textInput.type = 'text';
                textInput.className = 'form-control';
                textInput.value = currentValue || '';
                textInput.addEventListener('input', (e) => {
                    this.updateParameterValue(param.name, e.target.value);
                });
                return textInput;
                
            case 'number':
                const numberInput = document.createElement('input');
                numberInput.type = 'number';
                numberInput.className = 'form-control';
                numberInput.value = currentValue || '';
                if (param.min !== undefined) numberInput.min = param.min;
                if (param.max !== undefined) numberInput.max = param.max;
                if (param.step !== undefined) numberInput.step = param.step;
                numberInput.addEventListener('input', (e) => {
                    this.updateParameterValue(param.name, parseFloat(e.target.value) || 0);
                });
                return numberInput;
                
            case 'select':
                const select = document.createElement('select');
                select.className = 'form-control';
                param.options.forEach(option => {
                    const optionEl = document.createElement('option');
                    optionEl.value = option;
                    optionEl.textContent = option;
                    optionEl.selected = option === currentValue;
                    select.appendChild(optionEl);
                });
                select.addEventListener('change', (e) => {
                    this.updateParameterValue(param.name, e.target.value);
                });
                return select;
                
            case 'checkbox':
                const checkboxContainer = document.createElement('div');
                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.checked = currentValue || false;
                checkbox.addEventListener('change', (e) => {
                    this.updateParameterValue(param.name, e.target.checked);
                });
                checkboxContainer.appendChild(checkbox);
                return checkboxContainer;
                
            case 'textarea':
                const textarea = document.createElement('textarea');
                textarea.className = 'form-control';
                textarea.rows = 4;
                textarea.value = currentValue || '';
                textarea.addEventListener('input', (e) => {
                    this.updateParameterValue(param.name, e.target.value);
                });
                return textarea;
                
            case 'color':
                const colorContainer = document.createElement('div');
                colorContainer.style.display = 'flex';
                colorContainer.style.alignItems = 'center';
                colorContainer.style.gap = '8px';
                
                const colorInput = document.createElement('input');
                colorInput.type = 'color';
                colorInput.value = currentValue || '#000000';
                colorInput.addEventListener('input', (e) => {
                    this.updateParameterValue(param.name, e.target.value);
                });
                
                const colorText = document.createElement('input');
                colorText.type = 'text';
                colorText.className = 'form-control';
                colorText.value = currentValue || '#000000';
                colorText.style.flex = '1';
                colorText.addEventListener('input', (e) => {
                    colorInput.value = e.target.value;
                    this.updateParameterValue(param.name, e.target.value);
                });
                
                colorContainer.appendChild(colorInput);
                colorContainer.appendChild(colorText);
                return colorContainer;
                
            case 'multiselect':
                return this.createMultiSelectInput(param);
                
            default:
                const defaultInput = document.createElement('input');
                defaultInput.type = 'text';
                defaultInput.className = 'form-control';
                defaultInput.value = currentValue || '';
                defaultInput.addEventListener('input', (e) => {
                    this.updateParameterValue(param.name, e.target.value);
                });
                return defaultInput;
        }
    }

    createMultiSelectInput(param) {
        const container = document.createElement('div');
        container.className = 'multiselect-container';
        
        const display = document.createElement('div');
        display.className = 'multiselect-display';
        
        const dropdown = document.createElement('div');
        dropdown.className = 'multiselect-dropdown';
        dropdown.style.display = 'none';
        
        const currentValues = this.selectedItem.parameterValues[param.name] || [];
        
        // Create options
        param.options.forEach(option => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'multiselect-option';
            optionDiv.textContent = option;
            
            if (currentValues.includes(option)) {
                optionDiv.classList.add('selected');
            }
            
            optionDiv.addEventListener('click', () => {
                const newValues = [...currentValues];
                const index = newValues.indexOf(option);
                
                if (index > -1) {
                    newValues.splice(index, 1);
                    optionDiv.classList.remove('selected');
                } else {
                    newValues.push(option);
                    optionDiv.classList.add('selected');
                }
                
                this.updateParameterValue(param.name, newValues);
                this.updateMultiSelectDisplay(display, newValues);
            });
            
            dropdown.appendChild(optionDiv);
        });
        
        // Update display
        this.updateMultiSelectDisplay(display, currentValues);
        
        display.addEventListener('click', () => {
            dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
        });
        
        container.appendChild(display);
        container.appendChild(dropdown);
        
        return container;
    }

    updateMultiSelectDisplay(display, values) {
        display.innerHTML = '';
        
        if (values.length === 0) {
            display.innerHTML = '<span style="color: var(--color-text-secondary);">Select options...</span>';
            return;
        }
        
        values.forEach(value => {
            const tag = document.createElement('div');
            tag.className = 'multiselect-tag';
            tag.innerHTML = `${value} <button type="button">✕</button>`;
            
            tag.querySelector('button').addEventListener('click', (e) => {
                e.stopPropagation();
                const newValues = values.filter(v => v !== value);
                this.updateParameterValue(param.name, newValues);
                this.updatePropertiesPanel();
            });
            
            display.appendChild(tag);
        });
    }

    updateParameterValue(paramName, value) {
        if (this.selectedItem) {
            this.selectedItem.parameterValues[paramName] = value;
            this.generateCode();
        }
    }

    editNode(nodeId) {
        this.selectNode(nodeId);
    }

    deleteNode(nodeId) {
        if (confirm('Are you sure you want to delete this workflow item?')) {
            this.workflowItems = this.workflowItems.filter(item => item.id !== nodeId);
            
            const nodeElement = document.querySelector(`[data-node-id="${nodeId}"]`);
            if (nodeElement) {
                nodeElement.remove();
            }
            
            if (this.selectedItem && this.selectedItem.id === nodeId) {
                this.selectedItem = null;
                this.updatePropertiesPanel();
            }
            
            this.updateWorkflowStatus();
            this.generateCode();
            
            if (this.workflowItems.length === 0) {
                this.showPlaceholder();
            }
        }
    }

    generateCode() {
        const codeDisplay = document.getElementById('codeDisplay');
        
        if (this.workflowItems.length === 0) {
            codeDisplay.textContent = `// Your generated ExtendScript code will appear here
// Add templates to the canvas to start building your script

function myAfterEffectsScript() {
    // Script content will be generated based on your workflow
    alert('Welcome to AE Script Generator!');
}`;
            return;
        }
        
        let generatedCode = '// Generated by AE Script Generator\n';
        generatedCode += '// Created on: ' + new Date().toLocaleString() + '\n\n';
        
        // Generate main function wrapper
        generatedCode += 'function executeWorkflow() {\n';
        generatedCode += '    try {\n\n';
        
        // Generate code for each workflow item
        this.workflowItems.forEach((item, index) => {
            if (item.type === 'template' && this.codeTemplates[item.templateId]) {
                let templateCode = this.codeTemplates[item.templateId];
                
                // Replace parameter placeholders
                Object.entries(item.parameterValues).forEach(([key, value]) => {
                    const placeholder = new RegExp(`{{${key}}}`, 'g');
                    
                    if (typeof value === 'string') {
                        templateCode = templateCode.replace(placeholder, `'${value.replace(/'/g, "\\'")}'`);
                    } else if (typeof value === 'boolean') {
                        templateCode = templateCode.replace(placeholder, value.toString());
                    } else if (Array.isArray(value)) {
                        templateCode = templateCode.replace(placeholder, JSON.stringify(value));
                    } else {
                        templateCode = templateCode.replace(placeholder, String(value));
                    }
                });
                
                generatedCode += '        // ' + item.name + '\n';
                generatedCode += '        ' + templateCode.split('\n').join('\n        ') + '\n\n';
            } else {
                // Generate placeholder code for workflow components
                generatedCode += '        // ' + item.name + '\n';
                generatedCode += '        // TODO: Implement ' + item.type + ' logic\n';
                
                // Add parameter comments
                Object.entries(item.parameterValues).forEach(([key, value]) => {
                    generatedCode += `        // ${key}: ${JSON.stringify(value)}\n`;
                });
                generatedCode += '\n';
            }
        });
        
        generatedCode += '    } catch (error) {\n';
        generatedCode += '        alert("Error executing workflow: " + error.toString());\n';
        generatedCode += '    }\n';
        generatedCode += '}\n\n';
        generatedCode += '// Execute the workflow\n';
        generatedCode += 'executeWorkflow();';
        
        codeDisplay.textContent = generatedCode;
    }

    updateWorkflowStatus() {
        const status = document.getElementById('workflowStatus');
        const count = this.workflowItems.length;
        
        if (count === 0) {
            status.className = 'status status--info';
            status.textContent = 'No workflow items';
        } else {
            status.className = 'status status--success';
            status.textContent = `${count} workflow item${count > 1 ? 's' : ''}`;
        }
    }

    hidePlaceholder() {
        const placeholder = document.querySelector('.canvas-placeholder');
        if (placeholder) {
            placeholder.style.display = 'none';
        }
    }

    showPlaceholder() {
        const placeholder = document.querySelector('.canvas-placeholder');
        if (placeholder) {
            placeholder.style.display = 'block';
        }
    }

    handleSearch(e) {
        const searchTerm = e.target.value.toLowerCase();
        const templateCards = document.querySelectorAll('.template-card');
        
        templateCards.forEach(card => {
            const name = card.querySelector('.template-name').textContent.toLowerCase();
            const description = card.querySelector('.template-description').textContent.toLowerCase();
            
            if (name.includes(searchTerm) || description.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    clearWorkflow() {
        if (this.workflowItems.length === 0) return;
        
        if (confirm('Are you sure you want to clear the entire workflow?')) {
            this.workflowItems = [];
            this.selectedItem = null;
            
            document.querySelectorAll('.workflow-node').forEach(node => {
                node.remove();
            });
            
            this.updatePropertiesPanel();
            this.updateWorkflowStatus();
            this.generateCode();
            this.showPlaceholder();
            
            this.showToast('Workflow cleared successfully');
        }
    }

    saveWorkflow() {
        const workflowData = {
            items: this.workflowItems,
            timestamp: Date.now(),
            version: '1.0'
        };
        
        const dataStr = JSON.stringify(workflowData, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = 'ae-workflow-' + new Date().toISOString().slice(0, 10) + '.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showToast('Workflow saved successfully');
    }

    showExportModal() {
        document.getElementById('exportModal').classList.remove('hidden');
    }

    hideExportModal() {
        document.getElementById('exportModal').classList.add('hidden');
    }

    downloadScript() {
        const scriptName = document.getElementById('scriptName').value || 'MyAEScript';
        const description = document.getElementById('scriptDescription').value;
        const includeComments = document.getElementById('includeComments').checked;
        const addHeader = document.getElementById('addHeader').checked;
        
        let code = document.getElementById('codeDisplay').textContent;
        
        if (addHeader) {
            let header = `/*
Script Name: ${scriptName}
Description: ${description || 'Generated by AE Script Generator'}
Author: AE Script Generator
Date: ${new Date().toLocaleString()}
Version: 1.0

Instructions:
1. Copy this script to your After Effects Scripts folder
2. Restart After Effects
3. Run the script from File > Scripts > ${scriptName}

Generated with AE Script Generator - No-Code After Effects Automation
*/

`;
            code = header + code;
        }
        
        if (!includeComments) {
            code = code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
        }
        
        const blob = new Blob([code], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = scriptName + '.jsx';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.hideExportModal();
        this.showToast('Script exported successfully');
    }

    copyCode() {
        const codeDisplay = document.getElementById('codeDisplay');
        const code = codeDisplay.textContent;
        
        navigator.clipboard.writeText(code).then(() => {
            this.showToast('Code copied to clipboard');
        }).catch(() => {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = code;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            this.showToast('Code copied to clipboard');
        });
    }

    showToast(message) {
        const toast = document.getElementById('toast');
        const messageEl = toast.querySelector('.toast-message');
        
        messageEl.textContent = message;
        toast.classList.remove('hidden');
        
        setTimeout(() => {
            this.hideToast();
        }, 3000);
    }

    hideToast() {
        document.getElementById('toast').classList.add('hidden');
    }

    zoomCanvas(factor) {
        const canvas = document.getElementById('workflowCanvas');
        const currentTransform = canvas.style.transform;
        const currentScale = currentTransform.match(/scale\(([^)]+)\)/);
        const scale = currentScale ? parseFloat(currentScale[1]) * factor : factor;
        
        canvas.style.transform = `scale(${Math.max(0.1, Math.min(3, scale))})`;
        canvas.style.transformOrigin = 'center center';
    }

    fitCanvasToScreen() {
        const canvas = document.getElementById('workflowCanvas');
        canvas.style.transform = 'scale(1)';
    }
}

// Initialize the application
const app = new AEScriptGenerator();

// Make app globally available for event handlers
window.app = app;