using System.Diagnostics.CodeAnalysis;
using System.Globalization;
using System.Text.RegularExpressions;

namespace EOmponents.Blazor;

/// <summary>
/// Class-name helpers shared by the components, the C# counterpart of
/// <c>classes</c> in <c>@eoussama/eomponents</c>. Useful in your own markup too:
/// <c>&lt;a class="@Eo.Block("btn", "blue", ("lg", true))"&gt;</c>.
/// </summary>
public static partial class Eo
{
    /// <summary>
    /// The prefix the stylesheet was compiled with. Change it once at start-up
    /// if you changed <c>$prefix</c> in Sass. <c>null</c> goes back to the default.
    /// </summary>
    [AllowNull]
    public static string Prefix { get => field ?? "eo"; set; }

    [GeneratedRegex("^[a-zA-Z][a-zA-Z0-9-]*$")]
    private static partial Regex PaletteName();

    /// <summary>Whether a color names a palette entry (<c>blue</c>) rather than a CSS color (<c>#0d9488</c>).</summary>
    public static bool IsPaletteName(string? color) =>
        !string.IsNullOrWhiteSpace(color) && PaletteName().IsMatch(color);

    /// <summary><c>Cls("btn")</c> → <c>eo-btn</c>.</summary>
    public static string Cls(string name) => $"{Prefix}-{name}";

    /// <summary><c>Element("field", "input")</c> → <c>eo-field__input</c>.</summary>
    public static string Element(string block, string name) => $"{Prefix}-{block}__{name}";

    /// <summary>
    /// <c>Block("btn", "blue", ("lg", true))</c> → <c>eo-btn eo-btn--lg eo-blue</c>.
    /// A color that is not a palette name adds no class; pair with <see cref="Accent"/>.
    /// </summary>
    public static string Block(string name, string? color = null, params (string Modifier, bool Enabled)[] modifiers)
    {
        var block = Cls(name);
        var parts = new List<string> { block };

        foreach (var (modifier, enabled) in modifiers)
        {
            if (enabled) parts.Add($"{block}--{modifier}");
        }

        if (IsPaletteName(color)) parts.Add(Cls(color!));

        return string.Join(' ', parts);
    }

    /// <summary>Inline style for an arbitrary CSS color; <c>null</c> for palette names.</summary>
    public static string? Accent(string? color) =>
        string.IsNullOrWhiteSpace(color) || IsPaletteName(color) ? null : $"--{Prefix}-accent: {color}";

    /// <summary>Joins class names, skipping empty ones.</summary>
    public static string Join(params object?[] values) =>
        string.Join(' ', values.Select(value => value?.ToString()).Where(value => !string.IsNullOrWhiteSpace(value)));

    /// <summary>Reads an attribute a caller passed through unmatched attributes.</summary>
    internal static string? Attribute(IReadOnlyDictionary<string, object>? attributes, string name) =>
        attributes?.GetValueOrDefault(name)?.ToString();

    /// <summary>Reads the <c>class</c> a caller passed through unmatched attributes.</summary>
    internal static string? ClassOf(IReadOnlyDictionary<string, object>? attributes) =>
        Attribute(attributes, "class");

    /// <summary>Merges the accent with a <c>style</c> a caller passed through unmatched attributes.</summary>
    internal static string? StyleOf(string? color, IReadOnlyDictionary<string, object>? attributes) =>
        StyleOf(color, Attribute(attributes, "style"));

    /// <summary>Merges the accent with the caller's own style.</summary>
    internal static string? StyleOf(string? color, string? style)
    {
        var merged = string.Join("; ", new[] { Accent(color), style }.Where(part => !string.IsNullOrWhiteSpace(part)));
        return merged.Length == 0 ? null : merged;
    }

    /// <summary>Writes a number the way HTML reads it, whatever the culture of the app.</summary>
    internal static string? Number(double? value) => value?.ToString(CultureInfo.InvariantCulture);
}
