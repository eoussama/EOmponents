using Xunit;

namespace EOmponents.Blazor.Tests;

public class EoTests
{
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
