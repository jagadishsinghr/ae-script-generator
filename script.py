# Create comprehensive data for the After Effects Script Generator web app
import json

# Define the automation categories and templates
automation_data = {
    "categories": {
        "layer_management": {
            "name": "Layer Management",
            "description": "Organize, rename, and manage layers efficiently",
            "icon": "layers",
            "templates": [
                {
                    "id": "organize_layers",
                    "name": "Organize & Color Code Layers",
                    "description": "Automatically organize layers by type and apply color coding",
                    "parameters": [
                        {"name": "text_color", "type": "select", "options": ["Purple", "Blue", "Green", "Red"], "default": "Purple"},
                        {"name": "add_prefix", "type": "checkbox", "default": True, "label": "Add type prefix to names"},
                        {"name": "sort_by_type", "type": "checkbox", "default": True, "label": "Sort layers by type"}
                    ],
                    "code_template": """
function organizeAndColorCodeLayers() {
    var comp = app.project.activeItem;
    var colors = {text: 14, shape: 6, solid: 1, footage: 11, null: 0};
    for (var i = 1; i <= comp.numLayers; i++) {
        var layer = comp.layer(i);
        if (layer instanceof TextLayer) {
            layer.label = colors.text;
            if ({{add_prefix}}) layer.name = "[TXT] " + layer.name;
        }
        // Additional layer type handling...
    }
}"""
                },
                {
                    "id": "rename_layers",
                    "name": "Batch Rename Layers",
                    "description": "Rename multiple layers with custom patterns",
                    "parameters": [
                        {"name": "prefix", "type": "text", "default": "Layer", "label": "Prefix"},
                        {"name": "numbering", "type": "select", "options": ["01, 02, 03", "1, 2, 3", "A, B, C"], "default": "01, 02, 03"},
                        {"name": "replace_spaces", "type": "checkbox", "default": True, "label": "Replace spaces with underscores"}
                    ]
                }
            ]
        },
        "text_animation": {
            "name": "Text Animation",
            "description": "Create animated text sequences and lower thirds",
            "icon": "type",
            "templates": [
                {
                    "id": "text_sequence",
                    "name": "Animated Text Sequence",
                    "description": "Create multiple text layers with staggered animations",
                    "parameters": [
                        {"name": "text_lines", "type": "textarea", "default": "Line 1\\nLine 2\\nLine 3", "label": "Text Lines (one per line)"},
                        {"name": "font_size", "type": "number", "default": 72, "min": 12, "max": 200},
                        {"name": "animation_type", "type": "select", "options": ["Fade In", "Scale In", "Slide In", "Typewriter"], "default": "Fade In"},
                        {"name": "stagger_time", "type": "number", "default": 0.3, "min": 0.1, "max": 2.0, "step": 0.1}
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
                        {"name": "animation_duration", "type": "number", "default": 0.8, "min": 0.2, "max": 3.0, "step": 0.1}
                    ]
                }
            ]
        },
        "effects_automation": {
            "name": "Effects & Animation",
            "description": "Apply effects and expressions automatically",
            "icon": "zap",
            "templates": [
                {
                    "id": "apply_expressions",
                    "name": "Expression Applier",
                    "description": "Apply common expressions to selected properties",
                    "parameters": [
                        {"name": "expression_type", "type": "select", "options": ["Wiggle", "Bounce", "Loop", "Random", "Time-based"], "default": "Wiggle"},
                        {"name": "frequency", "type": "number", "default": 5, "min": 0.1, "max": 20, "step": 0.1},
                        {"name": "amplitude", "type": "number", "default": 30, "min": 1, "max": 500}
                    ]
                },
                {
                    "id": "fade_animation",
                    "name": "Fade In/Out Animation",
                    "description": "Add fade animations to selected layers",
                    "parameters": [
                        {"name": "fade_in_duration", "type": "number", "default": 0.5, "min": 0.1, "max": 5.0, "step": 0.1},
                        {"name": "fade_out_duration", "type": "number", "default": 0.5, "min": 0.1, "max": 5.0, "step": 0.1},
                        {"name": "easing", "type": "select", "options": ["Ease In Out", "Ease In", "Ease Out", "Linear"], "default": "Ease In Out"}
                    ]
                }
            ]
        },
        "composition_tools": {
            "name": "Composition Tools",
            "description": "Create and manage compositions efficiently",
            "icon": "grid",
            "templates": [
                {
                    "id": "batch_comps",
                    "name": "Batch Composition Creator",
                    "description": "Create multiple compositions from presets",
                    "parameters": [
                        {"name": "preset_type", "type": "select", "options": ["HD 1080p", "HD 720p", "4K", "Square 1080x1080", "Vertical 1080x1920"], "default": "HD 1080p"},
                        {"name": "duration", "type": "number", "default": 10, "min": 1, "max": 300},
                        {"name": "frame_rate", "type": "select", "options": ["24", "25", "30", "60"], "default": "30"},
                        {"name": "comp_names", "type": "textarea", "default": "Main_01\\nMain_02\\nMain_03", "label": "Composition Names"}
                    ]
                }
            ]
        },
        "render_automation": {
            "name": "Render Automation",
            "description": "Automate rendering workflows",
            "icon": "download",
            "templates": [
                {
                    "id": "multi_format_render",
                    "name": "Multi-Format Render Setup",
                    "description": "Set up render queue for multiple output formats",
                    "parameters": [
                        {"name": "formats", "type": "multiselect", "options": ["MP4 H.264", "ProRes 422", "PNG Sequence", "MOV", "AVI"], "default": ["MP4 H.264", "ProRes 422"]},
                        {"name": "output_folder", "type": "text", "default": "~/Desktop/Renders", "label": "Output Folder"},
                        {"name": "start_render", "type": "checkbox", "default": False, "label": "Start rendering immediately"}
                    ]
                }
            ]
        },
        "workflow_optimization": {
            "name": "Workflow Optimization",
            "description": "Streamline your After Effects workflow",
            "icon": "settings",
            "templates": [
                {
                    "id": "project_cleanup",
                    "name": "Project Cleanup",
                    "description": "Organize project items into folders and remove unused items",
                    "parameters": [
                        {"name": "create_folders", "type": "checkbox", "default": True, "label": "Create organizational folders"},
                        {"name": "move_unused", "type": "checkbox", "default": True, "label": "Move unused items to separate folder"},
                        {"name": "delete_unused", "type": "checkbox", "default": False, "label": "Delete unused items (caution!)"}
                    ]
                }
            ]
        }
    },
    "workflow_components": {
        "triggers": [
            {"id": "on_comp_select", "name": "When Composition Selected", "description": "Trigger when a composition is selected"},
            {"id": "on_layer_select", "name": "When Layer(s) Selected", "description": "Trigger when layer(s) are selected"},
            {"id": "on_property_select", "name": "When Property Selected", "description": "Trigger when a property is selected"}
        ],
        "actions": [
            {"id": "create_layer", "name": "Create Layer", "description": "Create a new layer of specified type"},
            {"id": "apply_effect", "name": "Apply Effect", "description": "Apply an effect to selected layers"},
            {"id": "set_keyframe", "name": "Set Keyframe", "description": "Set keyframes for selected properties"},
            {"id": "duplicate_layer", "name": "Duplicate Layer", "description": "Duplicate selected layers"},
            {"id": "render_comp", "name": "Render Composition", "description": "Add composition to render queue"}
        ],
        "conditions": [
            {"id": "if_layer_type", "name": "If Layer Type Is", "description": "Check if layer is of specific type"},
            {"id": "if_layer_count", "name": "If Layer Count", "description": "Check number of layers in composition"},
            {"id": "if_property_exists", "name": "If Property Exists", "description": "Check if specific property exists"}
        ]
    },
    "code_snippets": {
        "layer_operations": {
            "create_text_layer": "var textLayer = comp.layers.addText('{{text}}');",
            "create_solid": "var solid = comp.layers.addSolid([{{r}}, {{g}}, {{b}}], '{{name}}', {{width}}, {{height}}, 1.0);",
            "duplicate_layer": "var newLayer = layer.duplicate();",
            "set_position": "layer.transform.position.setValue([{{x}}, {{y}}]);",
            "apply_wiggle": "property.expression = 'wiggle({{freq}}, {{amp}})';",
            "fade_in": "opacity.setValueAtTime({{startTime}}, 0); opacity.setValueAtTime({{startTime}} + {{duration}}, 100);"
        },
        "utility_functions": {
            "validate_comp": "if (!comp || !(comp instanceof CompItem)) { alert('Please select a composition'); return; }",
            "undo_group": "app.beginUndoGroup('{{scriptName}}');",
            "end_undo": "app.endUndoGroup();",
            "error_handling": "try { {{code}} } catch(error) { alert('Error: ' + error.message); }"
        }
    }
}

# Save the data
with open('ae_script_generator_data.json', 'w') as f:
    json.dump(automation_data, f, indent=2)

print("Created comprehensive automation data for the web app")
print(f"Categories: {len(automation_data['categories'])}")
print(f"Total templates: {sum(len(cat['templates']) for cat in automation_data['categories'].values())}")
print(f"Workflow components: {len(automation_data['workflow_components']['triggers']) + len(automation_data['workflow_components']['actions']) + len(automation_data['workflow_components']['conditions'])}")