import {
  useBlockProps,
  BlockControls,
  InspectorControls,
  RichText,
} from "@wordpress/block-editor";
import {
  PanelBody,
  Toolbar,
  ToolbarDropdownMenu,
  ColorPalette,
} from "@wordpress/components";
import { getIconByLevel } from "./utils";
import { useSelect } from "@wordpress/data";
import { __ } from "@wordpress/i18n";
import metadata from "./block.json";

export default function Edit({ attributes, setAttributes }) {
  const colors = useSelect("core/block-editor").getSettings().colors;

  const { text, level, textColor, bgColor } = attributes;

  return (
    <>
      <InspectorControls>
        <PanelBody title={__("Text color", metadata.textdomain)}>
          <ColorPalette
            colors={colors}
            value={textColor}
            onChange={(textColor) => setAttributes({ textColor })}
          />
        </PanelBody>
        <PanelBody title={__("Background color", metadata.textdomain)}>
          <ColorPalette
            colors={colors}
            value={bgColor}
            onChange={(bgColor) => setAttributes({ bgColor })}
          />
        </PanelBody>
      </InspectorControls>
      <BlockControls>
        <Toolbar>
          <ToolbarDropdownMenu
            label={__("Headline Level", metadata.textdomain)}
            icon={getIconByLevel(level)}
            controls={[
              {
                title: __("Headline 1", metadata.textdomain),
                icon: getIconByLevel("h1"),
                onClick: () => setAttributes({ level: "h1" }),
              },
              {
                title: __("Headline 2", metadata.textdomain),
                icon: getIconByLevel("h2"),
                onClick: () => setAttributes({ level: "h2" }),
              },
              {
                title: __("Headline 3", metadata.textdomain),
                icon: getIconByLevel("h3"),
                onClick: () => setAttributes({ level: "h3" }),
              },
              {
                title: __("Headline 4", metadata.textdomain),
                icon: getIconByLevel("h4"),
                onClick: () => setAttributes({ level: "h4" }),
              },
              {
                title: __("Headline 5", metadata.textdomain),
                icon: getIconByLevel("h5"),
                onClick: () => setAttributes({ level: "h5" }),
              },
              {
                title: __("Headline 6", metadata.textdomain),
                icon: getIconByLevel("h6"),
                onClick: () => setAttributes({ level: "h6" }),
              },
            ]}
          />
        </Toolbar>
      </BlockControls>
      <RichText
        {...useBlockProps()}
        tagName="h2"
        value={text}
        allowedFormats={[]}
        onChange={(text) => setAttributes({ text })}
        placeholder={__("Enter text", metadata.textdomain)}
        style={{
          color: textColor,
          backgroundColor: bgColor,
          display: "inline-block",
          padding: ".25rem",
        }}
      />
    </>
  );
}
