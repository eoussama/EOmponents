using Xunit;

namespace EOmponents.Blazor.Tests;

// The prefix is shared by every component, so nothing else runs while it changes.
[CollectionDefinition(nameof(EoTests), DisableParallelization = true)]
[Collection(nameof(EoTests))]
public class EoTests
{
    [Fact]
    public void Follows_the_prefix_of_the_stylesheet()
    {
        try
        {
            Eo.Prefix = "ui";

            Assert.Equal("ui-btn ui-btn--lg ui-blue", Eo.Block("btn", "blue", ("lg", true)));
            Assert.Equal("ui-field__input", Eo.Element("field", "input"));
            Assert.Equal("--ui-accent: teal(1)", Eo.Accent("teal(1)"));
        }
        finally
        {
            Eo.Prefix = null;
        }
    }

    [Fact]
    public void Builds_class_names()
    {
        Assert.Equal("eo-btn eo-btn--lg eo-blue", Eo.Block("btn", "blue", ("lg", true), ("sm", false)));
        Assert.Equal("eo-field__input", Eo.Element("field", "input"));
        Assert.Equal("a b", Eo.Join("a", null, "", "b"));
    }

    [Theory]
    [InlineData("blue", true)]
    [InlineData("my-brand2", true)]
    [InlineData("#0d9488", false)]
    [InlineData("rgb(0 0 0)", false)]
    [InlineData("", false)]
    [InlineData(null, false)]
    public void Tells_palette_names_from_css_colors(string? color, bool expected)
    {
        Assert.Equal(expected, Eo.IsPaletteName(color));
        Assert.Equal(expected || string.IsNullOrEmpty(color), Eo.Accent(color) is null);
    }
}
