# The Complete After Effects Scripting Guide for Endless Automation

*Transform your After Effects workflow with powerful ExtendScript automation*

## Table of Contents

1. [Foundation: ExtendScript Fundamentals](#foundation-extendscript-fundamentals)
2. [After Effects Object Model](#after-effects-object-model)
3. [Essential Automation Scripts](#essential-automation-scripts)
4. [Building ScriptUI Panels](#building-scriptui-panels)
5. [Advanced Automation Workflows](#advanced-automation-workflows)
6. [Plugin Development Basics](#plugin-development-basics)
7. [Template Scripts Library](#template-scripts-library)
8. [Best Practices & Debugging](#best-practices--debugging)

---

## Foundation: ExtendScript Fundamentals

### What is ExtendScript?

ExtendScript is Adobe's enhanced JavaScript (ES3) that provides programmatic access to After Effects. It allows you to:
- Automate repetitive tasks
- Create custom workflows 
- Build user interfaces
- Generate compositions programmatically
- Control rendering and effects
- Interface with external data sources

### Setting Up Your Development Environment

#### Option 1: Visual Studio Code (Recommended)
1. Install the **ExtendScript Debugger** extension
2. Connect to After Effects for live debugging
3. Use modern editor features like IntelliSense

#### Option 2: ExtendScript Toolkit (Legacy)
- Older but still functional for basic scripting
- Built-in data browser for exploring AE objects

### Basic Script Structure

```javascript
// Basic script template
app.beginUndoGroup("Script Name"); // Group all actions for single undo

try {
    // Your script logic here
    var activeComp = app.project.activeItem;
    
    if (activeComp && activeComp instanceof CompItem) {
        // Safe to work with composition
        alert("Active composition: " + activeComp.name);
    } else {
        alert("Please select a composition");
    }
    
} catch (error) {
    alert("Error: " + error.toString());
} finally {
    app.endUndoGroup(); // Always end undo group
}
```

### File Extensions
- **.jsx** - Standard ExtendScript files
- **.jsxbin** - Encrypted binary scripts (protects source code)

---

## After Effects Object Model

### Hierarchy Overview

```
Application (app)
├── Project
│   ├── Items (compositions, footage, folders)
│   └── RenderQueue
│       └── RenderQueueItems
└── Settings & Preferences

CompItem (Composition)
├── Layers
│   ├── Properties
│   │   ├── Keyframes
│   │   └── Expressions
│   └── Effects
└── Markers
```

### Core Objects Reference

#### Application Object
```javascript
// Access application
app.version;                    // AE version
app.buildName;                 // Build number
app.project;                   // Current project
app.project.activeItem;        // Selected comp/item

// Project methods
app.newProject();              // Create new project
app.open(file);               // Open project file
app.quit();                   // Quit application
```

#### Project Object
```javascript
var proj = app.project;

// Project properties
proj.file;                     // Project file path
proj.numItems;                 // Number of items
proj.items;                    // ItemCollection
proj.activeItem;               // Currently selected item

// Add items
proj.items.addComp(name, width, height, pixelAspect, duration, frameRate);
proj.items.addFolder(name);
proj.importFile(importOptions);
```

#### CompItem Object
```javascript
var comp = app.project.activeItem;

// Composition properties
comp.name;                     // Composition name
comp.width;                    // Width in pixels
comp.height;                   // Height in pixels
comp.duration;                 // Duration in seconds
comp.frameRate;                // Frames per second
comp.workAreaStart;            // Work area start time
comp.workAreaDuration;         // Work area duration

// Layer operations
comp.layers.add(avItem);       // Add layer from footage
comp.layers.addText(sourceText); // Add text layer
comp.layers.addSolid(color, name, width, height, pixelAspect);
comp.layers.addShape();        // Add shape layer
comp.layers.addNull();         // Add null object
comp.layers.addCamera();       // Add camera
comp.layers.addLight();        // Add light
```

#### Layer Object
```javascript
var layer = comp.layer(1); // Get first layer

// Layer properties
layer.name;                    // Layer name
layer.index;                   // Layer index
layer.startTime;               // Layer start time
layer.inPoint;                 // In point
layer.outPoint;                // Out point
layer.stretch;                 // Time stretch
layer.enabled;                 // Layer visibility

// Transform properties
layer.transform.position;      // Position property
layer.transform.scale;         // Scale property
layer.transform.rotation;      // Rotation property
layer.transform.anchorPoint;   // Anchor point
layer.transform.opacity;       // Opacity

// Effects
layer.Effects.addProperty("ADBE Gaussian Blur 2"); // Add effect
```

---

## Essential Automation Scripts

### 1. Layer Organization Script

```javascript
// Organize layers by type and apply color coding
app.beginUndoGroup("Organize Layers");

var comp = app.project.activeItem;
if (!comp || !(comp instanceof CompItem)) {
    alert("Please select a composition");
} else {
    // Color coding system
    var colors = {
        text: 14,      // Purple
        shape: 6,      // Orange  
        solid: 1,      // Red
        footage: 11,   // Blue
        null: 0        // No color
    };
    
    for (var i = 1; i <= comp.numLayers; i++) {
        var layer = comp.layer(i);
        
        // Apply color based on layer type
        if (layer instanceof TextLayer) {
            layer.label = colors.text;
            if (layer.name.indexOf("[TXT]") === -1) {
                layer.name = "[TXT] " + layer.name;
            }
        } else if (layer instanceof ShapeLayer) {
            layer.label = colors.shape;
            if (layer.name.indexOf("[SHAPE]") === -1) {
                layer.name = "[SHAPE] " + layer.name;
            }
        } else if (layer.source && layer.source instanceof SolidSource) {
            layer.label = colors.solid;
            if (layer.name.indexOf("[SOLID]") === -1) {
                layer.name = "[SOLID] " + layer.name;
            }
        } else if (layer.nullLayer) {
            layer.label = colors.null;
            if (layer.name.indexOf("[NULL]") === -1) {
                layer.name = "[NULL] " + layer.name;
            }
        } else {
            layer.label = colors.footage;
            if (layer.name.indexOf("[FOOTAGE]") === -1) {
                layer.name = "[FOOTAGE] " + layer.name;
            }
        }
    }
    
    alert("Layers organized successfully!");
}

app.endUndoGroup();
```

### 2. Batch Composition Creator

```javascript
// Create multiple compositions from spreadsheet data
app.beginUndoGroup("Batch Create Compositions");

// Configuration
var compositionData = [
    {name: "Main_01", width: 1920, height: 1080, duration: 10, fps: 30},
    {name: "Main_02", width: 1920, height: 1080, duration: 15, fps: 30},
    {name: "Square_01", width: 1080, height: 1080, duration: 8, fps: 30},
    {name: "Vertical_01", width: 1080, height: 1920, duration: 12, fps: 30}
];

// Create folder for new comps
var folder = app.project.items.addFolder("Generated Comps");

// Create each composition
for (var i = 0; i < compositionData.length; i++) {
    var data = compositionData[i];
    var comp = folder.items.addComp(
        data.name,
        data.width,
        data.height,
        1.0, // pixel aspect ratio
        data.duration,
        data.fps
    );
    
    // Add background solid
    var bgColor = [0.1, 0.1, 0.1]; // Dark gray
    var bgLayer = comp.layers.addSolid(
        bgColor,
        "Background",
        data.width,
        data.height,
        1.0
    );
    
    // Lock background layer
    bgLayer.locked = true;
}

alert("Created " + compositionData.length + " compositions!");
app.endUndoGroup();
```

### 3. Advanced Layer Sequencer

```javascript
// Sequence layers with custom timing and effects
app.beginUndoGroup("Sequence Layers");

var comp = app.project.activeItem;
if (!comp || !(comp instanceof CompItem)) {
    alert("Please select a composition");
} else {
    // Sequencing parameters
    var offsetTime = 0.5;      // Time between each layer
    var overlapTime = 0.2;     // Overlap between layers
    var fadeInDuration = 0.3;  // Fade in duration
    var fadeOutDuration = 0.3; // Fade out duration
    
    var selectedLayers = comp.selectedLayers;
    if (selectedLayers.length === 0) {
        alert("Please select layers to sequence");
    } else {
        for (var i = 0; i < selectedLayers.length; i++) {
            var layer = selectedLayers[i];
            var startTime = i * (offsetTime - overlapTime);
            
            // Set layer timing
            layer.startTime = startTime;
            
            // Add fade in/out keyframes
            var opacity = layer.transform.opacity;
            
            // Fade in
            opacity.setValueAtTime(startTime, 0);
            opacity.setValueAtTime(startTime + fadeInDuration, 100);
            
            // Fade out (at layer out point)
            var outPoint = layer.outPoint;
            opacity.setValueAtTime(outPoint - fadeOutDuration, 100);
            opacity.setValueAtTime(outPoint, 0);
            
            // Apply easing
            for (var j = 1; j <= opacity.numKeys; j++) {
                opacity.setTemporalEaseAtKey(j, [new KeyframeEase(0, 75)], [new KeyframeEase(0, 75)]);
            }
        }
        
        alert("Sequenced " + selectedLayers.length + " layers!");
    }
}

app.endUndoGroup();
```

### 4. Expression Applier Toolkit

```javascript
// Apply common expressions to selected properties
app.beginUndoGroup("Apply Expressions");

var expressions = {
    wiggle: 'wiggle(5, 30)',
    bounce: 'amp = .1;\nfreq = 2.0;\ndecay = 2.0;\nn = 0;\nif (numKeys > 0){\nn = nearestKey(time).index;\nif (key(n).time > time){\nn--;}}\nif (n == 0){ t = 0;}else{t = time - key(n).time;}\nif (n > 0 && t < 1){\nv = velocityAtTime(key(n).time - thisComp.frameDuration/10);\nvalue + v*amp*Math.sin(freq*t*2*Math.PI)/Math.exp(decay*t);}else{value;}',
    loop: 'loopOut("cycle")',
    randomChoice: 'posterizeTime(1);\nseedRandom(index);\nrandom()',
    time: 'time * 360' // For rotation
};

// Get selected properties
var selectedProperties = app.project.activeItem.selectedProperties;

if (selectedProperties.length === 0) {
    alert("Please select properties to apply expressions to");
} else {
    // Simple dialog to choose expression
    var choice = prompt("Choose expression:\n1. Wiggle\n2. Bounce\n3. Loop\n4. Random\n5. Time", "1");
    
    var selectedExpression;
    switch(choice) {
        case "1": selectedExpression = expressions.wiggle; break;
        case "2": selectedExpression = expressions.bounce; break;
        case "3": selectedExpression = expressions.loop; break;
        case "4": selectedExpression = expressions.randomChoice; break;
        case "5": selectedExpression = expressions.time; break;
        default: 
            alert("Invalid choice");
            app.endUndoGroup();
            return;
    }
    
    // Apply expression to selected properties
    for (var i = 0; i < selectedProperties.length; i++) {
        var prop = selectedProperties[i];
        if (prop.canSetExpression) {
            prop.expression = selectedExpression;
        }
    }
    
    alert("Applied expression to " + selectedProperties.length + " properties");
}

app.endUndoGroup();
```

---

## Building ScriptUI Panels

### Basic Panel Template

```javascript
// Create a dockable panel
function createMainPanel(thisObj) {
    var panel = (thisObj instanceof Panel) ? thisObj : new Window("dialog", "My Script Panel");
    
    // Main group
    var mainGroup = panel.add("group", undefined, {name: "mainGroup"});
    mainGroup.orientation = "column";
    mainGroup.alignChildren = ["fill", "top"];
    mainGroup.spacing = 10;
    
    // Header
    var headerGroup = mainGroup.add("group");
    headerGroup.add("statictext", undefined, "Automation Toolkit");
    
    // Tabs
    var tabPanel = mainGroup.add("tabbedpanel");
    
    // Tab 1 - Layer Tools
    var layerTab = tabPanel.add("tab", undefined, "Layers");
    var layerGroup = layerTab.add("group");
    layerGroup.orientation = "column";
    layerGroup.alignChildren = "fill";
    
    var organizeBtn = layerGroup.add("button", undefined, "Organize Layers");
    var sequenceBtn = layerGroup.add("button", undefined, "Sequence Selected");
    
    // Tab 2 - Composition Tools  
    var compTab = tabPanel.add("tab", undefined, "Compositions");
    var compGroup = compTab.add("group");
    compGroup.orientation = "column";
    compGroup.alignChildren = "fill";
    
    var batchCreateBtn = compGroup.add("button", undefined, "Batch Create Comps");
    var renderBtn = compGroup.add("button", undefined, "Auto Render");
    
    // Event handlers
    organizeBtn.onClick = function() {
        // Call organize layers script
        organizeLayersScript();
    };
    
    sequenceBtn.onClick = function() {
        // Call sequence script
        sequenceLayersScript();
    };
    
    batchCreateBtn.onClick = function() {
        // Call batch create script
        batchCreateCompositionsScript();
    };
    
    // Show panel
    if (panel instanceof Window) {
        panel.center();
        panel.show();
    } else {
        panel.layout.layout(true);
    }
    
    return panel;
}

// Initialize
createMainPanel(this);
```

### Advanced Panel with Dynamic Content

```javascript
// Advanced panel with dynamic dropdowns and input validation
function createAdvancedPanel(thisObj) {
    var panel = (thisObj instanceof Panel) ? thisObj : new Window("dialog", "Advanced Automation");
    
    panel.orientation = "column";
    panel.alignChildren = ["fill", "top"];
    panel.spacing = 15;
    panel.margins = 15;
    
    // Title
    var title = panel.add("statictext", undefined, "Advanced Automation Panel");
    title.graphics.font = "Arial-Bold:14";
    
    // Expression section
    var expGroup = panel.add("panel", undefined, "Expression Tools");
    expGroup.orientation = "column";
    expGroup.alignChildren = "fill";
    expGroup.margins = 10;
    
    // Dropdown for expressions
    var expDropdown = expGroup.add("dropdownlist", undefined, [
        "Wiggle Animation",
        "Bounce Effect", 
        "Loop Animation",
        "Random Values",
        "Time-based Rotation"
    ]);
    expDropdown.selection = 0;
    
    // Parameters group
    var paramGroup = expGroup.add("group");
    paramGroup.add("statictext", undefined, "Frequency:");
    var freqInput = paramGroup.add("edittext", undefined, "5");
    freqInput.characters = 5;
    
    paramGroup.add("statictext", undefined, "Amplitude:");
    var ampInput = paramGroup.add("edittext", undefined, "30");
    ampInput.characters = 5;
    
    var applyExpBtn = expGroup.add("button", undefined, "Apply to Selected Properties");
    
    // Composition Tools
    var compGroup = panel.add("panel", undefined, "Composition Tools");
    compGroup.orientation = "column";
    compGroup.alignChildren = "fill";
    compGroup.margins = 10;
    
    // Composition presets
    var presetGroup = compGroup.add("group");
    presetGroup.add("statictext", undefined, "Preset:");
    var presetDropdown = presetGroup.add("dropdownlist", undefined, [
        "HD 1080p 30fps",
        "HD 720p 30fps", 
        "Square 1080x1080",
        "Vertical 1080x1920",
        "4K 2160p 30fps"
    ]);
    presetDropdown.selection = 0;
    
    var createCompBtn = compGroup.add("button", undefined, "Create Composition");
    
    // Event Handlers
    applyExpBtn.onClick = function() {
        var selectedExp = expDropdown.selection.text;
        var freq = parseFloat(freqInput.text) || 5;
        var amp = parseFloat(ampInput.text) || 30;
        
        applyExpressionToSelection(selectedExp, freq, amp);
    };
    
    createCompBtn.onClick = function() {
        var preset = presetDropdown.selection.text;
        createCompositionFromPreset(preset);
    };
    
    // Layout and show
    if (panel instanceof Window) {
        panel.center();
        panel.show();
    } else {
        panel.layout.layout(true);
    }
    
    return panel;
}

function applyExpressionToSelection(expressionType, freq, amp) {
    app.beginUndoGroup("Apply Expression");
    
    var expressions = {
        "Wiggle Animation": 'wiggle(' + freq + ', ' + amp + ')',
        "Bounce Effect": generateBounceExpression(),
        "Loop Animation": 'loopOut("cycle")',
        "Random Values": 'posterizeTime(' + freq + ');\nrandom() * ' + amp,
        "Time-based Rotation": 'time * ' + freq * 360
    };
    
    var selectedProps = app.project.activeItem.selectedProperties;
    
    if (selectedProps.length === 0) {
        alert("Please select properties first");
    } else {
        for (var i = 0; i < selectedProps.length; i++) {
            var prop = selectedProps[i];
            if (prop.canSetExpression) {
                prop.expression = expressions[expressionType];
            }
        }
        alert("Applied " + expressionType + " to " + selectedProps.length + " properties");
    }
    
    app.endUndoGroup();
}

// Initialize panel
createAdvancedPanel(this);
```

---

## Advanced Automation Workflows

### 1. Data-Driven Template System

```javascript
// Create templates that pull data from external JSON
function createDataDrivenTemplate() {
    app.beginUndoGroup("Create Data Template");
    
    // Sample data structure
    var projectData = {
        title: "My Project Title",
        subtitle: "Subtitle text here",
        colors: {
            primary: [1, 0, 0],    // Red
            secondary: [0, 1, 0],  // Green
            accent: [0, 0, 1]      // Blue
        },
        assets: {
            logo: "logo.png",
            background: "bg.jpg"
        },
        animations: {
            titleDuration: 3,
            fadeInTime: 0.5
        }
    };
    
    // Create composition
    var comp = app.project.items.addComp(
        projectData.title + "_Template",
        1920, 1080, 1.0, 10, 30
    );
    
    // Create background layer
    if (projectData.assets.background) {
        // In real scenario, import the file first
        var bgSolid = comp.layers.addSolid(
            projectData.colors.primary,
            "Background",
            1920, 1080, 1.0
        );
    }
    
    // Create title text layer
    var titleLayer = comp.layers.addText(projectData.title);
    var titleText = titleLayer.property("Source Text");
    var titleDocument = titleText.value;
    
    titleDocument.fontSize = 72;
    titleDocument.fillColor = projectData.colors.secondary;
    titleDocument.font = "Arial-Bold";
    titleDocument.justification = ParagraphJustification.CENTER_JUSTIFY;
    
    titleText.setValue(titleDocument);
    
    // Position title
    titleLayer.transform.position.setValue([960, 400]);
    
    // Create subtitle
    var subtitleLayer = comp.layers.addText(projectData.subtitle);
    var subtitleText = subtitleLayer.property("Source Text");
    var subtitleDocument = subtitleText.value;
    
    subtitleDocument.fontSize = 36;
    subtitleDocument.fillColor = projectData.colors.accent;
    subtitleDocument.font = "Arial";
    subtitleDocument.justification = ParagraphJustification.CENTER_JUSTIFY;
    
    subtitleText.setValue(subtitleDocument);
    subtitleLayer.transform.position.setValue([960, 500]);
    
    // Add animations
    animateTextLayer(titleLayer, projectData.animations);
    animateTextLayer(subtitleLayer, projectData.animations);
    
    alert("Data-driven template created successfully!");
    app.endUndoGroup();
}

function animateTextLayer(layer, animationSettings) {
    var opacity = layer.transform.opacity;
    var position = layer.transform.position;
    var startPos = position.value;
    
    // Fade in animation
    opacity.setValueAtTime(0, 0);
    opacity.setValueAtTime(animationSettings.fadeInTime, 100);
    
    // Slide in from left
    position.setValueAtTime(0, [startPos[0] - 200, startPos[1]]);
    position.setValueAtTime(animationSettings.fadeInTime, startPos);
    
    // Add easing
    for (var i = 1; i <= opacity.numKeys; i++) {
        opacity.setTemporalEaseAtKey(i, [new KeyframeEase(0, 75)], [new KeyframeEase(0, 75)]);
    }
    
    for (var j = 1; j <= position.numKeys; j++) {
        position.setTemporalEaseAtKey(j, [new KeyframeEase(0, 75), new KeyframeEase(0, 75)], [new KeyframeEase(0, 75), new KeyframeEase(0, 75)]);
    }
}
```

### 2. Automated Rendering System

```javascript
// Automated rendering with multiple output formats
function setupAutomatedRendering() {
    app.beginUndoGroup("Setup Auto Render");
    
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please select a composition");
        app.endUndoGroup();
        return;
    }
    
    // Define output formats
    var outputFormats = [
        {
            name: "MP4_High",
            template: "H.264",
            settings: {
                format: "H.264",
                quality: "High Quality"
            }
        },
        {
            name: "ProRes_422",
            template: "Apple ProRes 422",
            settings: {
                format: "Apple ProRes 422",
                quality: "Best Settings"
            }
        },
        {
            name: "PNG_Sequence",
            template: "PNG Sequence",
            settings: {
                format: "PNG Sequence",
                quality: "Best Settings"
            }
        }
    ];
    
    // Add composition to render queue multiple times
    for (var i = 0; i < outputFormats.length; i++) {
        var format = outputFormats[i];
        var renderItem = app.project.renderQueue.items.add(comp);
        
        // Configure output module
        var outputModule = renderItem.outputModule(1);
        
        // Set output path
        var outputPath = "~/Desktop/Renders/" + comp.name + "_" + format.name + "/";
        var outputFile = new File(outputPath + comp.name + "_" + format.name);
        
        outputModule.file = outputFile;
        
        // Apply render template (if exists)
        try {
            outputModule.applyTemplate(format.template);
        } catch (e) {
            // Template doesn't exist, configure manually
            configureOutputModule(outputModule, format.settings);
        }
        
        // Set render settings
        var renderSettings = renderItem.renderSettings;
        renderSettings.quality = RQItemStatus.BEST_SETTINGS;
        renderSettings.resolution = RQItemStatus.FULL_RESOLUTION;
    }
    
    // Option to start rendering immediately
    var startRender = confirm("Start rendering now?");
    if (startRender) {
        app.project.renderQueue.render();
    }
    
    alert("Added " + outputFormats.length + " render items to queue");
    app.endUndoGroup();
}

function configureOutputModule(outputModule, settings) {
    // Configure output module based on settings
    // This would contain specific configuration code
    // based on the format requirements
}
```

### 3. Project Cleanup and Organization

```javascript
// Comprehensive project cleanup and organization
function cleanupProject() {
    app.beginUndoGroup("Cleanup Project");
    
    var project = app.project;
    var items = project.items;
    
    // Create organizational folders
    var folders = {
        comps: project.items.addFolder("01_Compositions"),
        footage: project.items.addFolder("02_Footage"),
        solids: project.items.addFolder("03_Solids"),
        precomps: project.items.addFolder("04_Precomps"),
        unused: project.items.addFolder("99_Unused")
    };
    
    var stats = {
        organized: 0,
        unused: 0,
        deleted: 0
    };
    
    // Process each item
    for (var i = project.numItems; i >= 1; i--) {
        var item = project.item(i);
        
        // Skip if item is already in a folder
        if (item.parentFolder !== project) continue;
        
        // Categorize and move items
        if (item instanceof CompItem) {
            // Determine if it's a main comp or precomp
            if (item.usedIn.length === 0) {
                // Main composition
                item.parentFolder = folders.comps;
            } else {
                // Precomposition
                item.parentFolder = folders.precomps;
            }
            stats.organized++;
            
        } else if (item instanceof FootageItem) {
            if (item.source instanceof SolidSource) {
                item.parentFolder = folders.solids;
            } else {
                item.parentFolder = folders.footage;
            }
            stats.organized++;
            
        } else if (item instanceof FolderItem) {
            // Keep existing folders at root level
            continue;
        }
        
        // Check if item is unused
        if (item.usedIn.length === 0 && !(item instanceof CompItem)) {
            item.parentFolder = folders.unused;
            stats.unused++;
        }
    }
    
    // Option to delete unused items
    if (stats.unused > 0) {
        var deleteUnused = confirm("Found " + stats.unused + " unused items. Move to trash?");
        if (deleteUnused) {
            for (var j = folders.unused.numItems; j >= 1; j--) {
                folders.unused.item(j).remove();
                stats.deleted++;
            }
            folders.unused.remove();
        }
    }
    
    // Rename compositions with consistent naming
    renameCompositionsConsistently();
    
    alert("Project cleanup complete!\n" +
          "Organized: " + stats.organized + " items\n" +
          "Unused: " + stats.unused + " items\n" +
          "Deleted: " + stats.deleted + " items");
    
    app.endUndoGroup();
}

function renameCompositionsConsistently() {
    var project = app.project;
    var compsFolder = null;
    
    // Find compositions folder
    for (var i = 1; i <= project.numItems; i++) {
        var item = project.item(i);
        if (item instanceof FolderItem && item.name === "01_Compositions") {
            compsFolder = item;
            break;
        }
    }
    
    if (!compsFolder) return;
    
    // Rename compositions with numbering
    for (var j = 1; j <= compsFolder.numItems; j++) {
        var comp = compsFolder.item(j);
        if (comp instanceof CompItem) {
            var newName = "COMP_" + padNumber(j, 2) + "_" + comp.name.replace(/[^a-zA-Z0-9_]/g, "_");
            comp.name = newName;
        }
    }
}

function padNumber(num, length) {
    var str = num.toString();
    while (str.length < length) {
        str = "0" + str;
    }
    return str;
}
```

---

## Template Scripts Library

### Quick Animation Presets

```javascript
// Library of common animation presets
var AnimationPresets = {
    
    // Fade in/out animations
    fadeIn: function(layer, duration) {
        duration = duration || 0.5;
        var opacity = layer.transform.opacity;
        opacity.setValueAtTime(layer.inPoint, 0);
        opacity.setValueAtTime(layer.inPoint + duration, 100);
        this.applyEasing(opacity, opacity.numKeys - 1, opacity.numKeys);
    },
    
    fadeOut: function(layer, duration) {
        duration = duration || 0.5;
        var opacity = layer.transform.opacity;
        opacity.setValueAtTime(layer.outPoint - duration, 100);
        opacity.setValueAtTime(layer.outPoint, 0);
        this.applyEasing(opacity, opacity.numKeys - 1, opacity.numKeys);
    },
    
    // Scale animations
    scaleIn: function(layer, duration, startScale) {
        duration = duration || 0.5;
        startScale = startScale || 0;
        var scale = layer.transform.scale;
        var endScale = scale.value;
        
        scale.setValueAtTime(layer.inPoint, [startScale, startScale]);
        scale.setValueAtTime(layer.inPoint + duration, endScale);
        this.applyEasing(scale, scale.numKeys - 1, scale.numKeys);
    },
    
    // Slide animations
    slideInFromLeft: function(layer, distance, duration) {
        distance = distance || 200;
        duration = duration || 0.5;
        var position = layer.transform.position;
        var endPos = position.value;
        
        position.setValueAtTime(layer.inPoint, [endPos[0] - distance, endPos[1]]);
        position.setValueAtTime(layer.inPoint + duration, endPos);
        this.applyEasing(position, position.numKeys - 1, position.numKeys);
    },
    
    // Rotation animations
    spin: function(layer, rotations, duration) {
        rotations = rotations || 1;
        duration = duration || 1;
        var rotation = layer.transform.rotation;
        var startRotation = rotation.value;
        
        rotation.setValueAtTime(layer.inPoint, startRotation);
        rotation.setValueAtTime(layer.inPoint + duration, startRotation + (360 * rotations));
        this.applyLinearEasing(rotation, rotation.numKeys - 1, rotation.numKeys);
    },
    
    // Utility function for easing
    applyEasing: function(property, startKey, endKey) {
        var easeIn = new KeyframeEase(0, 75);
        var easeOut = new KeyframeEase(0, 75);
        
        for (var i = startKey; i <= endKey; i++) {
            property.setTemporalEaseAtKey(i, [easeIn], [easeOut]);
        }
    },
    
    applyLinearEasing: function(property, startKey, endKey) {
        var linear = new KeyframeEase(0, 0);
        
        for (var i = startKey; i <= endKey; i++) {
            property.setTemporalEaseAtKey(i, [linear], [linear]);
        }
    }
};

// Usage example
function applyAnimationPreset() {
    app.beginUndoGroup("Apply Animation Preset");
    
    var comp = app.project.activeItem;
    if (!comp) {
        alert("Select a composition");
        return;
    }
    
    var selectedLayers = comp.selectedLayers;
    if (selectedLayers.length === 0) {
        alert("Select layers to animate");
        return;
    }
    
    // Apply fade in + slide in animation to selected layers
    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];
        AnimationPresets.fadeIn(layer, 0.8);
        AnimationPresets.slideInFromLeft(layer, 150, 0.8);
    }
    
    alert("Animation applied to " + selectedLayers.length + " layers");
    app.endUndoGroup();
}
```

### Text Layer Automation

```javascript
// Advanced text layer creation and styling
function createStyledTextLayers() {
    app.beginUndoGroup("Create Styled Text");
    
    var comp = app.project.activeItem;
    if (!comp) {
        alert("Select a composition");
        return;
    }
    
    var textStyles = [
        {
            text: "MAIN TITLE",
            fontSize: 84,
            font: "Arial-Bold",
            color: [1, 1, 1],
            position: [960, 300],
            tracking: 100
        },
        {
            text: "Subtitle text goes here",
            fontSize: 36,
            font: "Arial",
            color: [0.8, 0.8, 0.8],
            position: [960, 380],
            tracking: 0
        },
        {
            text: "Additional information",
            fontSize: 24,
            font: "Arial",
            color: [0.6, 0.6, 0.6],
            position: [960, 440],
            tracking: 50
        }
    ];
    
    var createdLayers = [];
    
    for (var i = 0; i < textStyles.length; i++) {
        var style = textStyles[i];
        var textLayer = comp.layers.addText(style.text);
        
        // Get text document
        var sourceText = textLayer.property("Source Text");
        var textDoc = sourceText.value;
        
        // Apply styling
        textDoc.fontSize = style.fontSize;
        textDoc.font = style.font;
        textDoc.fillColor = style.color;
        textDoc.justification = ParagraphJustification.CENTER_JUSTIFY;
        textDoc.tracking = style.tracking;
        
        // Apply changes
        sourceText.setValue(textDoc);
        
        // Set position
        textLayer.transform.position.setValue(style.position);
        
        // Add stroke effect for titles
        if (i === 0) {
            var stroke = textLayer.Effects.addProperty("ADBE Stroke");
            stroke.property("Color").setValue([0, 0, 0]);
            stroke.property("Stroke Width").setValue(4);
        }
        
        // Add drop shadow
        var dropShadow = textLayer.Effects.addProperty("ADBE Drop Shadow");
        dropShadow.property("Opacity").setValue(75);
        dropShadow.property("Direction").setValue(135);
        dropShadow.property("Distance").setValue(8);
        dropShadow.property("Softness").setValue(15);
        
        createdLayers.push(textLayer);
    }
    
    // Apply staggered animation to all text layers
    for (var j = 0; j < createdLayers.length; j++) {
        var layer = createdLayers[j];
        var delay = j * 0.3;
        
        // Offset start time
        layer.startTime = delay;
        
        // Add animation
        AnimationPresets.fadeIn(layer, 0.6);
        AnimationPresets.scaleIn(layer, 0.6, 80);
    }
    
    alert("Created " + textStyles.length + " styled text layers");
    app.endUndoGroup();
}
```

---

## Best Practices & Debugging

### Error Handling Best Practices

```javascript
// Robust error handling template
function robustScriptTemplate() {
    // Always wrap in undo group
    app.beginUndoGroup("Script Name");
    
    try {
        // Validate prerequisites
        if (!validateProject()) {
            throw new Error("Project validation failed");
        }
        
        // Main script logic
        performMainTask();
        
        // Success feedback
        showSuccessMessage();
        
    } catch (error) {
        // Handle errors gracefully
        handleError(error);
        
    } finally {
        // Always end undo group
        app.endUndoGroup();
    }
}

function validateProject() {
    var project = app.project;
    
    // Check if project exists
    if (!project) {
        alert("No project is open");
        return false;
    }
    
    // Check if composition is selected
    if (!project.activeItem || !(project.activeItem instanceof CompItem)) {
        alert("Please select a composition");
        return false;
    }
    
    // Check if composition has layers
    if (project.activeItem.numLayers === 0) {
        alert("Composition has no layers");
        return false;
    }
    
    return true;
}

function handleError(error) {
    // Log error details
    var errorMessage = "Script Error:\n" + 
                      "Message: " + error.message + "\n" +
                      "Line: " + (error.line || "Unknown") + "\n" +
                      "File: " + (error.fileName || "Unknown");
    
    // Show user-friendly message
    alert("An error occurred while running the script:\n\n" + error.message);
    
    // Write to console for debugging
    $.writeln("ERROR: " + errorMessage);
}

function showSuccessMessage() {
    alert("Script completed successfully!");
}
```

### Performance Optimization

```javascript
// Performance-optimized script patterns
function optimizedLayerProcessing() {
    app.beginUndoGroup("Optimized Processing");
    
    var comp = app.project.activeItem;
    var startTime = new Date().getTime();
    
    // Disable updates during processing
    app.beginSuppressDialogs();
    
    try {
        // Batch process layers efficiently
        var layers = [];
        for (var i = 1; i <= comp.numLayers; i++) {
            layers.push(comp.layer(i));
        }
        
        // Process in batches
        var batchSize = 10;
        for (var j = 0; j < layers.length; j += batchSize) {
            var batch = layers.slice(j, j + batchSize);
            processBatch(batch);
            
            // Update progress
            updateProgress(j + batch.length, layers.length);
        }
        
    } catch (error) {
        handleError(error);
    } finally {
        // Re-enable updates
        app.endSuppressDialogs(false);
        
        var endTime = new Date().getTime();
        var processingTime = (endTime - startTime) / 1000;
        
        alert("Processing completed in " + processingTime + " seconds");
    }
    
    app.endUndoGroup();
}

function processBatch(layers) {
    for (var i = 0; i < layers.length; i++) {
        var layer = layers[i];
        
        // Perform layer operations efficiently
        optimizeLayerProperties(layer);
    }
}

function optimizeLayerProperties(layer) {
    // Cache property references
    var transform = layer.transform;
    var position = transform.position;
    var scale = transform.scale;
    var rotation = transform.rotation;
    
    // Perform multiple operations on cached references
    // This is more efficient than calling layer.transform.position multiple times
}

function updateProgress(current, total) {
    var percent = Math.round((current / total) * 100);
    $.writeln("Progress: " + percent + "% (" + current + "/" + total + ")");
}
```

### Debugging Utilities

```javascript
// Debugging and logging utilities
var Debug = {
    enabled: true,
    
    log: function(message) {
        if (this.enabled) {
            $.writeln("[LOG] " + new Date().toTimeString() + ": " + message);
        }
    },
    
    warn: function(message) {
        if (this.enabled) {
            $.writeln("[WARN] " + new Date().toTimeString() + ": " + message);
        }
    },
    
    error: function(message) {
        $.writeln("[ERROR] " + new Date().toTimeString() + ": " + message);
    },
    
    inspect: function(obj, name) {
        if (!this.enabled) return;
        
        name = name || "Object";
        $.writeln("[INSPECT] " + name + ":");
        
        for (var prop in obj) {
            try {
                var value = obj[prop];
                var type = typeof value;
                $.writeln("  " + prop + ": " + type + " = " + value);
            } catch (e) {
                $.writeln("  " + prop + ": [Error accessing property]");
            }
        }
    },
    
    dumpLayerInfo: function(layer) {
        if (!this.enabled) return;
        
        $.writeln("[LAYER INFO] " + layer.name + ":");
        $.writeln("  Index: " + layer.index);
        $.writeln("  Start Time: " + layer.startTime);
        $.writeln("  Duration: " + (layer.outPoint - layer.inPoint));
        $.writeln("  Enabled: " + layer.enabled);
        $.writeln("  Locked: " + layer.locked);
        
        if (layer.source) {
            $.writeln("  Source: " + layer.source.name);
        }
    }
};

// Usage examples
function debuggingExample() {
    Debug.log("Starting script execution");
    
    var comp = app.project.activeItem;
    if (!comp) {
        Debug.error("No active composition");
        return;
    }
    
    Debug.log("Processing composition: " + comp.name);
    
    for (var i = 1; i <= comp.numLayers; i++) {
        var layer = comp.layer(i);
        Debug.dumpLayerInfo(layer);
        
        try {
            // Process layer
            processLayer(layer);
        } catch (error) {
            Debug.error("Failed to process layer " + layer.name + ": " + error.message);
        }
    }
    
    Debug.log("Script execution completed");
}
```

---

## Getting Started Checklist

### 1. Set Up Development Environment
- [ ] Install Visual Studio Code
- [ ] Install ExtendScript Debugger extension
- [ ] Enable "Allow Scripts to Write Files and Access Network" in AE preferences

### 2. Learn the Basics
- [ ] Understand the AE Object Model hierarchy
- [ ] Practice with simple property manipulation
- [ ] Master undo groups and error handling

### 3. Build Your First Scripts
- [ ] Start with layer organization script
- [ ] Create a simple expression applier
- [ ] Build a basic ScriptUI panel

### 4. Explore Advanced Features
- [ ] Data-driven template system
- [ ] Automated rendering workflows
- [ ] External file integration

### 5. Create Your Toolkit
- [ ] Build a library of reusable functions
- [ ] Create custom ScriptUI panels
- [ ] Develop project-specific automation

---

## Resources and References

### Official Documentation
- After Effects Scripting Guide: https://ae-scripting.docsforadobe.dev/
- Adobe ExtendScript Toolkit
- Adobe SDK Documentation

### Community Resources
- AE Enhancers Forums
- Adobe Community Forums
- GitHub repositories with AE scripts

### Recommended Tools
- Visual Studio Code + ExtendScript Debugger
- Adobe ExtendScript Toolkit (legacy)
- Script debugging utilities

### Learning Path
1. Master JavaScript fundamentals
2. Understand AE Object Model
3. Practice with simple automation scripts
4. Build ScriptUI panels
5. Develop complex workflow solutions

---

*This guide provides the foundation for creating endless automation possibilities in After Effects. Start with simple scripts and gradually build more complex solutions as you become comfortable with ExtendScript and the After Effects API.*