/*
    After Effects Automation Starter Template
    Created using the Complete AE Scripting Guide

    This template provides a foundation for building automation scripts
    Modify the functions below to create your custom automation tools
*/

// Main script execution
function main() {
    app.beginUndoGroup("My Automation Script");

    try {
        // Validate prerequisites
        if (!validateProject()) {
            return;
        }

        // Show options dialog
        var userOptions = showOptionsDialog();
        if (!userOptions) {
            return; // User cancelled
        }

        // Execute automation based on user selection
        executeAutomation(userOptions);

        // Success message
        alert("Automation completed successfully!");

    } catch (error) {
        alert("Error: " + error.message);
        $.writeln("Script Error: " + error.toString());
    } finally {
        app.endUndoGroup();
    }
}

// Validation functions
function validateProject() {
    if (!app.project) {
        alert("Please open a project first");
        return false;
    }

    if (!app.project.activeItem || !(app.project.activeItem instanceof CompItem)) {
        alert("Please select a composition");
        return false;
    }

    return true;
}

// Options dialog
function showOptionsDialog() {
    var dialog = new Window("dialog", "Automation Options");
    dialog.orientation = "column";
    dialog.alignChildren = ["fill", "top"];
    dialog.spacing = 10;
    dialog.margins = 16;

    // Header
    var header = dialog.add("statictext", undefined, "Choose Automation Type:");
    header.graphics.font = "Arial-Bold:14";

    // Options
    var optionsGroup = dialog.add("panel", undefined, "Available Automations");
    optionsGroup.orientation = "column";
    optionsGroup.alignChildren = "left";
    optionsGroup.margins = 10;

    var option1 = optionsGroup.add("radiobutton", undefined, "Organize & Color Code Layers");
    var option2 = optionsGroup.add("radiobutton", undefined, "Create Text Animation Sequence");
    var option3 = optionsGroup.add("radiobutton", undefined, "Apply Fade In/Out to Selected Layers");
    var option4 = optionsGroup.add("radiobutton", undefined, "Generate Lower Third Template");
    var option5 = optionsGroup.add("radiobutton", undefined, "Batch Render Multiple Formats");

    option1.value = true; // Default selection

    // Parameters group
    var paramsGroup = dialog.add("panel", undefined, "Parameters");
    paramsGroup.orientation = "row";
    paramsGroup.alignChildren = ["left", "center"];
    paramsGroup.margins = 10;

    paramsGroup.add("statictext", undefined, "Duration:");
    var durationInput = paramsGroup.add("edittext", undefined, "1.0");
    durationInput.characters = 5;

    paramsGroup.add("statictext", undefined, "Offset:");
    var offsetInput = paramsGroup.add("edittext", undefined, "0.2");
    offsetInput.characters = 5;

    // Buttons
    var buttonGroup = dialog.add("group");
    buttonGroup.alignment = "center";
    var okButton = buttonGroup.add("button", undefined, "Run Automation");
    var cancelButton = buttonGroup.add("button", undefined, "Cancel");

    okButton.onClick = function() {
        dialog.close(1);
    };

    cancelButton.onClick = function() {
        dialog.close(0);
    };

    var result = dialog.show();

    if (result === 1) {
        return {
            type: option1.value ? 1 : option2.value ? 2 : option3.value ? 3 : option4.value ? 4 : 5,
            duration: parseFloat(durationInput.text) || 1.0,
            offset: parseFloat(offsetInput.text) || 0.2
        };
    }

    return null;
}

// Main automation execution
function executeAutomation(options) {
    switch (options.type) {
        case 1:
            organizeAndColorCodeLayers();
            break;
        case 2:
            createTextAnimationSequence(options.duration, options.offset);
            break;
        case 3:
            applyFadeAnimation(options.duration);
            break;
        case 4:
            generateLowerThirdTemplate();
            break;
        case 5:
            setupBatchRender();
            break;
    }
}

// Automation Function 1: Organize and Color Code Layers
function organizeAndColorCodeLayers() {
    var comp = app.project.activeItem;
    var colors = {
        text: 14,      // Purple
        shape: 6,      // Orange  
        solid: 1,      // Red
        footage: 11,   // Blue
        null: 0        // No color
    };

    for (var i = 1; i <= comp.numLayers; i++) {
        var layer = comp.layer(i);

        if (layer instanceof TextLayer) {
            layer.label = colors.text;
            layer.name = "[TXT] " + layer.name.replace(/^\[\w+\] /, "");
        } else if (layer instanceof ShapeLayer) {
            layer.label = colors.shape;
            layer.name = "[SHAPE] " + layer.name.replace(/^\[\w+\] /, "");
        } else if (layer.source && layer.source instanceof SolidSource) {
            layer.label = colors.solid;
            layer.name = "[SOLID] " + layer.name.replace(/^\[\w+\] /, "");
        } else if (layer.nullLayer) {
            layer.label = colors.null;
            layer.name = "[NULL] " + layer.name.replace(/^\[\w+\] /, "");
        } else {
            layer.label = colors.footage;
            layer.name = "[FOOTAGE] " + layer.name.replace(/^\[\w+\] /, "");
        }
    }
}

// Automation Function 2: Create Text Animation Sequence
function createTextAnimationSequence(duration, offset) {
    var comp = app.project.activeItem;

    // Sample text content
    var textLines = [
        "Welcome to",
        "After Effects", 
        "Automation",
        "Made Easy"
    ];

    var yPos = 400;
    var textLayers = [];

    // Create text layers
    for (var i = 0; i < textLines.length; i++) {
        var textLayer = comp.layers.addText(textLines[i]);
        var sourceText = textLayer.property("Source Text");
        var textDoc = sourceText.value;

        // Style the text
        textDoc.fontSize = 72;
        textDoc.fillColor = [1, 1, 1];
        textDoc.font = "Arial-Bold";
        textDoc.justification = ParagraphJustification.CENTER_JUSTIFY;
        sourceText.setValue(textDoc);

        // Position
        textLayer.transform.position.setValue([960, yPos + (i * 100)]);

        // Animation timing
        var startTime = i * offset;
        textLayer.startTime = startTime;

        // Add fade in animation
        var opacity = textLayer.transform.opacity;
        opacity.setValueAtTime(startTime, 0);
        opacity.setValueAtTime(startTime + duration, 100);

        // Add scale animation
        var scale = textLayer.transform.scale;
        scale.setValueAtTime(startTime, [80, 80]);
        scale.setValueAtTime(startTime + duration, [100, 100]);

        // Apply easing
        for (var j = 1; j <= opacity.numKeys; j++) {
            opacity.setTemporalEaseAtKey(j, [new KeyframeEase(0, 75)], [new KeyframeEase(0, 75)]);
            scale.setTemporalEaseAtKey(j, [new KeyframeEase(0, 75), new KeyframeEase(0, 75)], [new KeyframeEase(0, 75), new KeyframeEase(0, 75)]);
        }

        textLayers.push(textLayer);
    }
}

// Automation Function 3: Apply Fade Animation
function applyFadeAnimation(duration) {
    var comp = app.project.activeItem;
    var selectedLayers = comp.selectedLayers;

    if (selectedLayers.length === 0) {
        alert("Please select layers to animate");
        return;
    }

    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];
        var opacity = layer.transform.opacity;

        // Fade in
        opacity.setValueAtTime(layer.inPoint, 0);
        opacity.setValueAtTime(layer.inPoint + duration, 100);

        // Fade out
        opacity.setValueAtTime(layer.outPoint - duration, 100);
        opacity.setValueAtTime(layer.outPoint, 0);

        // Apply easing
        for (var j = 1; j <= opacity.numKeys; j++) {
            opacity.setTemporalEaseAtKey(j, [new KeyframeEase(0, 75)], [new KeyframeEase(0, 75)]);
        }
    }
}

// Automation Function 4: Generate Lower Third Template
function generateLowerThirdTemplate() {
    var comp = app.project.activeItem;

    // Create background shape
    var bgLayer = comp.layers.addShape();
    bgLayer.name = "Lower Third Background";

    var bgGroup = bgLayer.property("Contents").addProperty("ADBE Vector Group");
    var bgRect = bgGroup.property("Contents").addProperty("ADBE Vector Shape - Rect");
    var bgFill = bgGroup.property("Contents").addProperty("ADBE Vector Graphic - Fill");

    // Style background
    bgFill.property("Color").setValue([0.2, 0.6, 1.0]); // Blue
    bgRect.property("Size").setValue([600, 120]);

    // Position background
    bgLayer.transform.position.setValue([400, 900]);

    // Create title text
    var titleLayer = comp.layers.addText("TITLE TEXT");
    var titleText = titleLayer.property("Source Text");
    var titleDoc = titleText.value;

    titleDoc.fontSize = 48;
    titleDoc.fillColor = [1, 1, 1];
    titleDoc.font = "Arial-Bold";
    titleDoc.justification = ParagraphJustification.LEFT_JUSTIFY;
    titleText.setValue(titleDoc);

    titleLayer.transform.position.setValue([150, 870]);

    // Create subtitle text
    var subtitleLayer = comp.layers.addText("Subtitle text");
    var subtitleText = subtitleLayer.property("Source Text");
    var subtitleDoc = subtitleText.value;

    subtitleDoc.fontSize = 24;
    subtitleDoc.fillColor = [0.9, 0.9, 0.9];
    subtitleDoc.font = "Arial";
    subtitleDoc.justification = ParagraphJustification.LEFT_JUSTIFY;
    subtitleText.setValue(subtitleDoc);

    subtitleLayer.transform.position.setValue([150, 910]);

    // Add slide-in animation
    var layers = [bgLayer, titleLayer, subtitleLayer];

    for (var i = 0; i < layers.length; i++) {
        var layer = layers[i];
        var position = layer.transform.position;
        var startPos = position.value;
        var animDelay = i * 0.1;

        // Slide in from left
        position.setValueAtTime(animDelay, [startPos[0] - 300, startPos[1]]);
        position.setValueAtTime(animDelay + 0.8, startPos);

        // Apply easing
        for (var j = 1; j <= position.numKeys; j++) {
            position.setTemporalEaseAtKey(j, [new KeyframeEase(0, 75), new KeyframeEase(0, 75)], [new KeyframeEase(0, 75), new KeyframeEase(0, 75)]);
        }
    }
}

// Automation Function 5: Setup Batch Render
function setupBatchRender() {
    var comp = app.project.activeItem;

    // Add multiple render queue items with different settings
    var formats = [
        {name: "MP4_High", outputModule: "H.264"},
        {name: "ProRes_422", outputModule: "Apple ProRes 422"},
        {name: "PNG_Sequence", outputModule: "PNG Sequence"}
    ];

    for (var i = 0; i < formats.length; i++) {
        var format = formats[i];
        var renderItem = app.project.renderQueue.items.add(comp);
        var outputModule = renderItem.outputModule(1);

        // Set output file path
        var outputPath = "~/Desktop/" + comp.name + "_" + format.name;
        outputModule.file = new File(outputPath);

        // Try to apply template
        try {
            outputModule.applyTemplate(format.outputModule);
        } catch (e) {
            // Template not found, use default
            $.writeln("Template not found: " + format.outputModule);
        }
    }

    // Ask user if they want to start rendering
    var startRender = confirm("Start rendering " + formats.length + " formats now?");
    if (startRender) {
        app.project.renderQueue.render();
    }
}

// Execute main function
main();
